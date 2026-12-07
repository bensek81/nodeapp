340

Mon Oct 04 2021 19:24:34 GMT+0100 (GMT+01:00)

  code-examples  javascript  compare the triplets hackerrank solution in javascript  ?

var result = [];
var aScore = 0,
    bScore = 0;
for (var i = 0; i < a.length; i++) {
    if (a[i] > b[i]) aScore++;
    if (a[i] < b[i]) bScore++;
}
result[0] = aScore;
result[1] = bScore;
return result;

