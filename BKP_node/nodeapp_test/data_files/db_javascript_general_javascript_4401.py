==============================
 settimeout en javascript  
==============================
setTimeout(function(){  	alert("Sup!");  }, 2000);//wait 2 seconds
setTimeout(() => { alert('Hello') }, 1000)
setTimeout(function(){  	console.log("hello"); }, 3000); //wait for atleast  3 seconds before console logging
console.log('hello'); setTimeout(() => {   console.log('async message that appears on the screen in 1 second') }, 1000); console.log('world');  // hello // world // async message that appears on the screen in 1 second
// wait 1000ms and then run func() let myTimeout = setTimeout(func, 1000); // cancel the timeout clearTimeout(myTimeout);
function doHomeWork(subject, callback){     setTimeout(callback,500);     console.log("doing my homework:", subject) }  doHomeWork("Maths", function(){console.log("finished my homework");}); 
  
==============================
4401 at  Tue Oct 12 2021 13:33:36 GMT+0100 (GMT+01:00)
==============================
