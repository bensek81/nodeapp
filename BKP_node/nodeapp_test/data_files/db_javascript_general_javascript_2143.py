==============================
 javascript check if two date are ugual  
==============================
const isSameDate = (dateA, dateB) => {   return dateA.toISOString() === dateB.toISOString(); }; const r = isSameDate(new Date(2010, 10, 20), new Date(2010, 10, 20)); console.log(r); //> true
  
==============================
2143 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
