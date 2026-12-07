533

Mon Oct 04 2021 19:24:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  find max of array of objects key  ?

Math.max.apply(Math, array.map(function(o) {
    return o.y;
}))
const shots = [{
    id: 1,
    amount: 2
}, {
    id: 2,
    amount: 4
}, {
    id: 3,
    amount: 52
}, {
    id: 4,
    amount: 36
}, {
    id: 5,
    amount: 13
}, {
    id: 6,
    amount: 33
}];
shots.reduce((acc, shot) => acc = acc > shot.amount ? acc : shot.amount, 0);
myArray.sort(function(a, b) {
    return a.Cost - b.Cost
}) var min = myArray[0],
    max = myArray[myArray.length - 1]

