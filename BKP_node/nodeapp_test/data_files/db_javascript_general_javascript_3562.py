==============================
 mm dd yyyy how to get date in this format in javascript  
==============================
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
var date_format = new Date();  document.write(innerHTML = date_format.getMonth()+'/'+ date_format.getDate()+'/'+date_format.getFullYear());
let today = new Date(); let dd = today.getDate();  let mm = today.getMonth()+1;  const yyyy = today.getFullYear(); if(dd<10)  {     dd=`0${dd}`; }   if(mm<10)  {     mm=`0${mm}`; }  today = `${mm}-${dd}-${yyyy}`; console.log(today); today = `${mm}/${dd}/${yyyy}`; console.log(today); today = `${dd}-${mm}-${yyyy}`; console.log(today); today = `${dd}/${mm}/${yyyy}`; console.log(today); // GET FUll DATE WITH DAY, MONTH and YEARS
  
==============================
3562 at  Tue Oct 12 2021 13:32:13 GMT+0100 (GMT+01:00)
==============================
