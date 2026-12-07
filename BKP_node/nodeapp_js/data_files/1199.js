1199

Mon Oct 04 2021 19:26:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript sort boolean value  ?

a = [false, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, true, false, true, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false, false];
a.sort(function(x, y) { // true values first         return (x === y)? 0 : x? -1 : 1;         // false values first         // return (x === y)? 0 : x? 1 : -1;     });          console.log(a);

