761

Mon Oct 04 2021 19:25:23 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to get prime numbers in javascript  ?

function isPrime(num) {
    for (let i = 2; i * i <= num; i++)
        if (num % i === 0) return false;
    return num > 1;
}

