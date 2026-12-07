1217

Mon Oct 04 2021 19:26:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript sum array values by key  ?

var array = [{
    name: "Peter",
    age: 43
}, {
    name: "John",
    age: 32
}, {
    name: "Jake",
    age: 21
}];
array.reduce(function(sum, current) {
    return sum + current.age;
}, 0); // 43 + 32 + 21 = 96

