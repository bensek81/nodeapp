616

Mon Oct 04 2021 19:25:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  get highest value in array of object javascript  ?

Math.max.apply(Math, array.map(function(o) {
    return o.y;
}))
var obj = {
    a: 1,
    b: 2,
    undefined: 1
};
Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);
Math.max.apply(Math, array.map(function(o) {
    return o.y;
}))
Math.max(...arr.map({
    value
} => value));

