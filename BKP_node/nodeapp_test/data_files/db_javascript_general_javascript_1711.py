==============================
 how to get today date in javascript  
==============================
let today = new Date().toLocaleDateString()  console.log(today)
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); var dateTime = date+' '+time; 
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); 
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); //var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); var dateTime = date+' '+time; The dateTime variable contains result as:  2018-8-3 //11:12:40
var today = new Date();     var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();     console.log(date) // output 2021-7-9
  
==============================
1711 at  Tue Oct 12 2021 13:29:01 GMT+0100 (GMT+01:00)
==============================
