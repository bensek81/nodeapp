1396

Mon Oct 04 2021 19:26:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  js foreach determine if last  ?

arr = [1, 2, 3];
arr.forEach(function(i, idx, array) {
    if (idx === array.length - 1) {
        console.log("Last callback call at index " + idx + " with value " + i);
    }
});

