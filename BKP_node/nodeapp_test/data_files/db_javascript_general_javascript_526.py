==============================
 await async sleep  
==============================
const sleep = (milliseconds) => {   return new Promise(resolve => setTimeout(resolve, milliseconds)) }  /*Use like so*/  async function timeSensativeAction(){ //must be async func   //do something here   await sleep(5000) //wait 5 seconds   //continue on... }  
  
==============================
526 at  Tue Oct 12 2021 13:26:55 GMT+0100 (GMT+01:00)
==============================
