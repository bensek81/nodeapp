229

Mon Oct 04 2021 19:24:22 GMT+0100 (GMT+01:00)

  code-examples  javascript  await async sleep  ?

const sleep = (milliseconds) => {
    return new Promise(resolve => setTimeout(resolve, milliseconds))
} /*Use like so*/
async function timeSensativeAction() { //must be async func   //do something here   await sleep(5000) //wait 5 seconds   //continue on... }

