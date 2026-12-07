==============================
 settimeout  
==============================
setTimeout(function(){  	alert("Sup!");  }, 2000);//wait 2 seconds
var delayInMilliseconds = 1000; //1 second  setTimeout(function() {   //your code to be executed after 1 second }, delayInMilliseconds); 
  setTimeout(function(){ alert("Hello"); }, 3000);  
// Run anonymous function after 5,000 milliseconds (5 seconds) setTimeout(() => { 	// Run code }, 5000);
setTimeout(() => console.log('running') , 1000)
function fastFunction (done) {   setTimeout(function () {     done()   }, 100) }  function slowFunction (done) {   setTimeout(function () {     done()   }, 300) } 
  
==============================
4400 at  Tue Oct 12 2021 13:33:36 GMT+0100 (GMT+01:00)
==============================
