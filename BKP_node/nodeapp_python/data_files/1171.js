1171

Mon Oct 04 2021 19:26:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript removing smallest number in array  ?

function removeSmallest(arr) {
    var min = Math.min(...arr);
    return arr.filter(e => e != min);
}

