1467

Mon Oct 04 2021 19:27:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  js remove undefined from object  ?

Object.keys(obj).forEach(key => obj[key] === undefined && delete obj[key])
var obj = {
    a: 1,
    b: undefined,
    c: 3
}
console.log(JSON.parse(JSON.stringify(obj)));
Output: {
    a: 1,
    c: 3
}

