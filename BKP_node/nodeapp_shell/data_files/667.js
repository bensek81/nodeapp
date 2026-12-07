667

Mon Oct 04 2021 19:25:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  hot to make a funtion constantly active JS  ?

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
console.log("Hello");
sleep(2000).then(() => {
    console.log("World!");
});

