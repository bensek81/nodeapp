==============================
 javascript set delay  
==============================
var delayInMilliseconds = 1000; //1 second  setTimeout(function() {   //your code to be executed after 1 second }, delayInMilliseconds); 
await new Promise(resolve => setTimeout(resolve, 1000));
    async function delay(delayInms) {       return new Promise(resolve  => {         setTimeout(() => {           resolve(2);         }, delayInms);       });     }     async function sample() {       console.log('a');       console.log('waiting...')       let delayres = await delay(3000);       console.log('b');     }     sample();
  
==============================
2638 at  Tue Oct 12 2021 13:30:37 GMT+0100 (GMT+01:00)
==============================
