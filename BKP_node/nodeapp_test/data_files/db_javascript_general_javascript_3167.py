==============================
 js date methods  
==============================
var d= new Date(); d.getFullYear();	//Get the year as a four digit number (yyyy) d.getMonth();	//Get the month as a number (0-11) d.getDate();	//Get the day as a number (1-31) d.getHours();	//Get the hour (0-23) d.getMinutes();	//Get the minute (0-59) d.getSeconds();	 //Get the second (0-59) d.getMilliseconds()	//Get the millisecond (0-999) d.getTime();	//Get the time (milliseconds since January 1, 1970) d.getDay();  //Get the weekday as a number (0-6) d.Date.now();	//Get the time. ECMAScript 5. d.setDate()	//Set the day as a number (1-31) d.setFullYear()	//Set the year (optionally month and day) d.setHours()	//Set the hour (0-23) d.setMilliseconds()	//Set the milliseconds (0-999) d.setMinutes()	//Set the minutes (0-59) d.setMonth()	//Set the month (0-11) d.setSeconds()	//Set the seconds (0-59) d.setTime()	//Set the time (milliseconds since January 1, 1970)
var d= new Date();  d.getFullYear();//Get the year as a four digit number (yyyy)  d.getMonth();//Get the month as a number (0-11)  d.getDate();//Get the day as a number (1-31)  d.getHours();//Get the hour (0-23)  d.getMinutes();//Get the minute (0-59)  d.getSeconds();//Get the second (0-59)  d.getMilliseconds();//Get the millisecond (0-999)  d.getTime();//Get the time (milliseconds since January 1, 1970)
let date = new Date(); //actual time in miliseconds let string = date.toString(); // expected output: Wed Jul 28 1993 14:39:07 GMT+0200 (CEST) // if you need more power: date-fns.js or moment.js
  
==============================
3167 at  Tue Oct 12 2021 13:31:30 GMT+0100 (GMT+01:00)
==============================
