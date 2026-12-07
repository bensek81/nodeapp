523

Mon Oct 04 2021 19:24:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  factorial recursion javascript  ?

function factorial(n) {
    if (n <= 1) {
        return 1;
    } else {
        var result = 1;
        result = factorial(n - 1) * n;
    }
    return result;
}

