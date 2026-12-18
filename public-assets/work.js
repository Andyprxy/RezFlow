'use strict';
const root=document.querySelector('#workspace'), {res,start}=document.body.dataset;
const roles={admin:'Admin',portal:'Student portal',maintenance:'Maintenance',security:'Security',access:'Visitors',transport:'Transport',housekeeping:'Housekeeping',finance:'Finance',vetting:'Applications',occupancy:'Occupancy',inspections:'Inspections',communication:'Messages'};
const jobs={
 maintenance:['Pick up repair','Mark repaired','Repaired'],
 security:['Start patrol','Complete patrol','Completed'],
 access:['Check in','Check out','Checked out'],
 transport:['Depart','Confirm arrival','Arrived'],
 housekeeping:['Start cleaning','Confirm clean','Cleaned'],
 finance:['Review payment','Reconcile','Reconciled'],
 vetting:['Review documents','Approve application','Approved'],
 occupancy:['Reserve bed','Confirm allocation','Allocated'],
 inspections:['Begin inspection','Sign off','Inspected'],
 communication:['Review notice','Publish notice','Published']
};
const sample=[
 ['maintenance','Loose wardrobe hinge','Room 104'],
 ['security','Evening perimeter check','North gate'],
 ['access','Visitor for L. Dube','Reception · 14:00'],
 ['transport','Campus shuttle','Main gate · 07:30'],
 ['housekeeping','Clean shared kitchen','Level 2'],
 ['finance','Match bursary payment','RF-224 · R4 200'],
 ['vetting','L. Nkosi','Application RF-208'],
 ['occupancy','M. Daniels','Room 205 · Bed B'],
 ['inspections','Move-in checklist','Room 104'],
 ['communication','Water service update','All residents · Friday 10:00']
];
const key='rf-sample-2-'+res;
let rows=sample.map(item=>[...item,0]);
try{rows=JSON.parse(sessionStorage.getItem(key))||rows}catch{}
let filter='all';
function view(){const k=location.hash.slice(1);return Object.hasOwn(roles,k)?k:start}
function save(){try{sessionStorage.setItem(key,JSON.stringify(rows))}catch{}}
function render(){
 const k=view(), all=k==='admin', student=k==='portal';
 document.querySelector('nav').innerHTML=Object.entries(roles).map(([id,label])=>'<a href="#'+id+'" '+(id===k?'aria-current="page"':'')+'>'+label+'</a>').join('');
 const list=rows.map(([role,title,detail,n],i)=>({role,title,detail,n,i})).filter(x=>all||(student?x.role==='maintenance'&&x.detail==='Room 104':x.role===k));
 const done=list.filter(x=>x.n===2).length;
 root.innerHTML='<p class="eyebrow">Sample workspace &nbsp; / &nbsp; '+(student?'Room 104':'Operations')+'</p><h1>'+roles[k]+'</h1>'+
 (student?'<form><label for="fault">Report a repair</label><select id="fault"><option>Leaking tap</option><option>Broken desk lamp</option><option>Stuck window</option></select><button>Submit repair</button></form><p>Switch to <a href="#maintenance">Maintenance</a> to pick up your request.</p>':
 '<div class="stats">'+[['all','All tasks',list.length],['open','Outstanding',list.length-done],['done','Finished',done]].map(([id,name,count])=>'<button data-filter="'+id+'" aria-pressed="'+(filter===id)+'">'+name+'<b>'+count+'</b></button>').join('')+'</div>')+'<div class="queue"></div>';
 const queue=root.querySelector('.queue');
 for(const x of list){
  if(!student&&((filter==='done'&&x.n!==2)||(filter==='open'&&x.n===2)))continue;
  const t=document.createElement('article');
  t.innerHTML='<div><a href="#'+x.role+'">'+roles[x.role]+'</a><h2></h2><small></small></div><span>'+(x.n===0?'Pending':x.n===1?'In progress':jobs[x.role][2])+'</span>'+(!student&&x.n<2?'<button data-step="'+x.i+'">'+jobs[x.role][x.n]+'</button>':'');
  t.querySelector('h2').textContent=x.title;t.querySelector('small').textContent=x.detail;queue.append(t);
 }
 if(!queue.children.length)queue.textContent='No tasks in this view.';
}
function update(msg){save();render();document.querySelector('[role=status]').textContent=msg}
root.onclick=e=>{
 const btn=e.target.closest('button');if(!btn)return;
 if(btn.dataset.filter){filter=btn.dataset.filter;render()}
 if(btn.dataset.step){const row=rows[Number(btn.dataset.step)];row[3]++;update(row[1]+' · '+(row[3]===1?'In progress':jobs[row[0]][2]))}
};
root.onsubmit=e=>{e.preventDefault();rows.unshift(['maintenance',document.querySelector('#fault').value,'Room 104',0]);update('Repair added to the maintenance queue.')};
document.querySelector('#reset').onclick=()=>{rows=sample.map(item=>[...item,0]);filter='all';update('Sample records restored.')};
addEventListener('hashchange',()=>{filter='all';render();document.querySelector('[role=status]').textContent='';scrollTo(0,0)});
render();
