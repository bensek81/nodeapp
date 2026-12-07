1024

Mon Oct 04 2021 19:25:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript filter array by another array  ?

arr1 = [1, 2, 3, 4], arr2 = [2, 4], response = arr1.filter(item => !arr2.includes(item));
var arr = [1, 2, 3, 4],
    brr = [2, 4],
    res = arr.filter(f => !brr.includes(f));
console.log(res);

