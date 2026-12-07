26

Tue Oct 12 2021 12:26:02 GMT+0000 (temps universel coordonné)

 “javascript factorial” Code Answer’s''

function factorial(n) {
    if (n < 0) return;
    if (n < 2) return 1;
    return n * factorial(n - 1);
}

