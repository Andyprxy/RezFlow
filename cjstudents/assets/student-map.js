// CJ Students map. Device location is transient, independent of shuttle dispatch.
import { $ } from './common.js'
const pretoria = [-25.7479, 28.213]
let dispose

export function closeStudentMap() {
  dispose?.()
  dispose = undefined
}
export function openStudentMap() {
  const L = window.L, status = $('#location-status'), detail = $('#location-detail')
  const locate = $('#my-location'), reset = $('#pretoria'), note = $('#map-note')
  if (!L) {
    status.textContent = 'Map unavailable'
    detail.textContent = 'Refresh to try again.'
    locate.disabled = reset.disabled = true
    return
  }
  const map = L.map('map', {
    minZoom: 3, maxZoom: 19, scrollWheelZoom: false, zoomControl: false,
    attributionControl: false, zoomAnimation: false
  }).setView(pretoria, 14)
  L.control.attribution({prefix:false}).addTo(map)
  L.control.zoom({position:'topright'}).addTo(map)
  const bounds = L.latLngBounds([[-25.79030868847,28.12929153442],[-25.72073513441,28.29666137695]])
  L.imageOverlay('../assets/pretoria.svg?v=cj-map2',bounds,{
    pane:'tilePane', zIndex:1, interactive:false,
    attribution:'<a href="https://openfreemap.org/">OpenFreeMap</a> · <a href="https://openmaptiles.org/">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map)
  const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{
    zIndex:2, maxZoom:19, updateWhenIdle:true, keepBuffer:1, className:'street-layer'
  })
  let closed = false, watch = null, permission, dot, following = false, generation = 0
  function layers() {
    if (map.getZoom() <= 14 && bounds.contains(map.getBounds())) {
      tiles.remove()
      note.hidden = true
    } else if (!map.hasLayer(tiles)) tiles.addTo(map)
  }
  map.on('moveend resize',layers)
  layers()
  tiles.on('tileerror',() => {
    if (!closed && map.hasLayer(tiles)) {
      note.textContent = 'Street tiles unavailable. Tap Pretoria for the saved city map.'
      note.hidden = false
    }
  })
  tiles.on('tileload',() => { if (!closed) note.hidden = true })
  function label(title, message) {
    status.textContent = title
    detail.textContent = message
    locate.setAttribute('aria-pressed',String(following))
  }
  function stop() {
    generation++
    if (watch !== null) navigator.geolocation.clearWatch(watch)
    watch = null
    dot?.remove()
    dot = undefined
    following = false
  }
  function fallback(message = 'Use the arrow to show your location.') {
    stop()
    map.setView(pretoria,14,{animate:false})
    label('Pretoria',message)
  }
  function denied() {
    fallback('Location is off. Allow it in your browser to see your position.')
  }
  function start() {
    if (closed || document.hidden) return
    if (!navigator.geolocation) return fallback('Location is unavailable on this device.')
    if (permission?.state === 'denied') return denied()
    following = true
    if (dot) {
      map.setView(dot.getLatLng(),16,{animate:false})
      label('Your location','Following your position while this map is open.')
      return
    }
    if (watch !== null) return
    label('Finding your location…','Showing Pretoria until your device responds.')
    const id = ++generation
    try {
      watch = navigator.geolocation.watchPosition(({coords}) => {
        if (closed || generation !== id || document.hidden) return
        const pos = L.latLng(coords.latitude,coords.longitude)
        const first = !dot
        if (first) {
          dot = L.marker(pos,{
            icon:L.divIcon({className:'my-position',iconSize:[20,20]}),
            title:'Your location',alt:'Your location',keyboard:false
          }).addTo(map)
        } else dot.setLatLng(pos)
        if (following) {
          if (first) map.setView(pos,coords.accuracy > 500 ? 14 : 16,{animate:false})
          else if (map.distance(map.getCenter(),pos) > 8) map.panTo(pos,{animate:false})
          label('Your location','Estimated accuracy within '+Math.ceil(coords.accuracy)+' m')
        }
      },(err) => {
        if (closed || generation !== id) return
        if (err.code === 1) denied()
        else fallback('Location unavailable. Tap the arrow to retry.')
      },{maximumAge:15000,timeout:12000,enableHighAccuracy:false})
    } catch { denied() }
  }
  function checkPermission() {
    if (closed || document.hidden) return
    if (permission?.state === 'granted') start()
    else if (permission?.state === 'denied') denied()
    else fallback()
  }
  async function initialise() {
    if (!navigator.permissions?.query) return
    try {
      permission = await navigator.permissions.query({name:'geolocation'})
      if (closed) return
      permission.onchange = checkPermission
      if (watch === null) checkPermission()
    } catch { /* Browsers without the permission query use the location button. */ }
  }
  map.on('dragstart',() => {
    following = false
    label('Explore the map','Tap the arrow to centre on your location.')
  })
  locate.onclick = start
  reset.onclick = () => fallback()
  function visibility() {
    if (document.hidden) fallback()
    else checkPermission()
  }
  document.addEventListener('visibilitychange',visibility)
  dispose = () => {
    closed = true
    stop()
    if (permission) permission.onchange = null
    document.removeEventListener('visibilitychange',visibility)
    locate.onclick = reset.onclick = null
    map.remove()
  }
  initialise()
}
