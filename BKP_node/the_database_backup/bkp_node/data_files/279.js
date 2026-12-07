279

Mon Oct 04 2021 19:24:28 GMT+0100 (GMT+01:00)

  code-examples  javascript  change list of objects to list js  ?

var inputArray = [{
    value: 1
}, {
    value: 2
}];
var normalizedArray = inputArray.map((obj) => {
    return obj.value;
});
console.log(normalizedArray.join(","))

