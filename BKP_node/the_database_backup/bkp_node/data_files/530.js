530

Mon Oct 04 2021 19:24:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  find in highest value key from an object javascript  ?

Math.max.apply(Math, array.map(function(o) {
    return o.y;
}))
var obj = {
    a: 1,
    b: 2,
    undefined: 1
};
Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);
var obj = {
    a: 1,
    b: 2,
    undefined: 1
};
Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);

