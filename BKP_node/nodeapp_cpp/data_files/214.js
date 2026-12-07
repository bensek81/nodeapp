214

Mon Oct 04 2021 19:24:21 GMT+0100 (GMT+01:00)

  code-examples  javascript  array left rotation javascript  ?

function rotLeft(a, d) {
    let rslt = a.slice(d).concat(a.slice(0, d));
    return rslt
}

