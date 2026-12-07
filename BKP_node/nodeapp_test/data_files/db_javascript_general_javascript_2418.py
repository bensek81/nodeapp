==============================
 javascript json foreach value  
==============================
const data = await response.json();  data.forEach(obj => {   Object.entries(obj).forEach(([key, value]) => {     console.log(`${key} ${value}`);   });   console.log('-------------------'); });
var arr = [ "one", "two", "three", "four", "five" ]; var obj = { one:1, two:2, three:3, four:4, five:5 };  jQuery.each(arr, function() {   $("#" + this).text("My id is " + this + ".");   return (this != "four"); // will stop running to skip "five" });  jQuery.each(obj, function(i, val) {   $("#" + i).append(document.createTextNode(" - " + val)); });
  
==============================
2418 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
