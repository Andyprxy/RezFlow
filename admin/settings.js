// V1 defaults. Confirm against the property register at commissioning.
window.residenceSettings = {
  defaultBeds: 241,
  inspectionRooms: { All:445, East:280, West:165 }
};
window.residenceBedCount = function(){
  const rooms = window.globalRoomData || [];
  const counts = rooms.map(room => Number(room.Total_Beds || room.Capacity));
  return counts.length && counts.every(n => Number.isInteger(n) && n>0)
    ? counts.reduce((sum,n) => sum+n,0) : window.residenceSettings.defaultBeds;
};
