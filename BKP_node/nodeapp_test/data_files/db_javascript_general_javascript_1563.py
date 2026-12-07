==============================
 how to change timestamp to date js  
==============================
var timestamp = 1607110465663 var date = new Date(timestamp); console.log(date.getTime()) console.log(date)
//  human date --> timestamp  function toTimestamp(strDate){    var datum = Date.parse(strDate);    return datum/1000; } alert(toTimestamp('02/13/2009 23:31:30'));
const toTimestamp=(strDate)=>{    var datum = Date.parse(strDate);    return datum/1000; } console.log(toTimestamp('02/13/2009 23:31:30'));
function toTimestamp(strDate){    var datum = Date.parse(strDate);    return datum/1000; } alert(toTimestamp('02/13/2009 23:31:30')); 
  
==============================
1563 at  Tue Oct 12 2021 13:28:47 GMT+0100 (GMT+01:00)
==============================
