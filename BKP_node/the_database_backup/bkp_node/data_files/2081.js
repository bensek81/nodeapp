2081

Mon Oct 04 2021 19:28:28 GMT+0100 (GMT+01:00)

  code-examples  javascript  wait for time javascript  ?

//code before the pause setTimeout(function(){     //do what you need here }, 2000);
function sleep(milliseconds) {
    const start = Date.now();
    while (Date.now() - start < milliseconds);
}
console.log("Hello");
sleep(2000);
console.log("World!");
setTimeout(function() { // ...     }, 10000);  // or  .then(() => {   // ...   ({ timeout: 10000 });       });

