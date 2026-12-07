1487

Mon Oct 04 2021 19:27:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  js timer wait before functoin  ?

//code before the pause setTimeout(function(){     //do what you need here }, 2000);
wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
setTimeout(() => {
    console.log("World!");
}, 2000);

