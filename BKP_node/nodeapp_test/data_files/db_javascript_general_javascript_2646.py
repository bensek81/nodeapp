==============================
 javascript setinterval  
==============================
setInterval(function(){  	console.log("Oooo Yeaaa!"); }, 2000);//run this thang every 2 seconds
function func(){   console.log("Ran") } setInterval(func,1000)//Runs the "func" function every second
setInterval(function() {   //Your code }, 1000); //Every 1000ms = 1sec
loadingProgress(max, jump, speed) {   const loadBar = setInterval(() => {     if(this.load_current < max){       this.load_current += jump || 1;     } else {       clearInterval(loadBar);       this.onOk()       if(this.isFrom == 'isReject') {         this.$emit('loadRejectErros');       }     }   }, speed); },
setInterval(function(){   console.log("Hello");   console.log("World"); }, 2000); //repeat every 2s
setInterval(function(){  	console.log("print this once every 3 second"); }, 3000);//run this thang every 3 seconds
  
==============================
2646 at  Tue Oct 12 2021 13:30:38 GMT+0100 (GMT+01:00)
==============================
