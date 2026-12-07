12

Mon Oct 04 2021 19:23:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  “javascript factorial” Code Answer’s'  ?

function factorial(n) {
    if (n < 0) return;
    if (n < 2) return 1;
    return n * factorial(n - 1);
}

