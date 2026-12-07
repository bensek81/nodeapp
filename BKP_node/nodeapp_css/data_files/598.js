598

Mon Oct 04 2021 19:25:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  get array of all property in object array  ?

objArray = [{
    foo: 1,
    bar: 2
}, {
    foo: 3,
    bar: 4
}, {
    foo: 5,
    bar: 6
}];
let result = objArray.map(a => a.foo); //[1,3,5] //OR let result = objArray.map(({ foo }) => foo) //[1,3,5]

