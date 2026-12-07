1428

Mon Oct 04 2021 19:27:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  js isprome  ?

function isPrime(n) {
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
        else continue;
    }
    return true;
}

