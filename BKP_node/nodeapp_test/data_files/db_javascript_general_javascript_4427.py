==============================
 sleep in react  
==============================
    sleep = (milliseconds) => {         return new Promise(resolve => setTimeout(resolve, milliseconds))     } 	     componentDidUpdate(prevProps, prevState, snapshot) {             this.sleep(5000).then(r => {             // do something       	    })     }
async function init() {   console.log(1);   await sleep(1000);   console.log(2); }  function sleep(ms) {   return new Promise((resolve) => {     setTimeout(resolve, ms);   }); }  // one liner let sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
setTimeout(() => {  console.log("World!"); }, 2000);
  
==============================
4427 at  Tue Oct 12 2021 13:33:38 GMT+0100 (GMT+01:00)
==============================
