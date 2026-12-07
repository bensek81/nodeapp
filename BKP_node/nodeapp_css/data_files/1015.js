1015

Mon Oct 04 2021 19:25:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript do arrays intersect  ?

let intersection = arrA.filter(x => arrB.includes(x));

function getArraysIntersection(a1, a2) {
    return a1.filter(function(n) {
        return a2.indexOf(n) !== -1;
    });
}
var colors1 = ["red", "blue", "green"];
var colors2 = ["red", "yellow", "blue"];
var intersectingColors = getArraysIntersection(colors1, colors2); //["red", "blue"]

