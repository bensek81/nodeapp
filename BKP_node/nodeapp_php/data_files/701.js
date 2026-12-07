701

Mon Oct 04 2021 19:25:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to check if a number is float javascript  ?

function isInt(n) {
    return Number(n) === n && n % 1 === 0;
}

function isFloat(n) {
    return Number(n) === n && n % 1 !== 0;
}

