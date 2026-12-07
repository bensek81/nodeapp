==============================
 current time in javascript  
==============================
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); var dateTime = date+' '+time; 
var today = new Date(); var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); 
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); 
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); //var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); var dateTime = date+' '+time; The dateTime variable contains result as:  2018-8-3 //11:12:40
    new Date().toLocaleString();  >> "09/08/2014, 2:35:56 AM" 
var today = new Date().toLocaleDateString(undefined, {     day: '2-digit',     month: '2-digit',     year: 'numeric',     hour: '2-digit',     minute: '2-digit',     second: '2-digit' }) 
  
==============================
896 at  Tue Oct 12 2021 13:27:35 GMT+0100 (GMT+01:00)
==============================
