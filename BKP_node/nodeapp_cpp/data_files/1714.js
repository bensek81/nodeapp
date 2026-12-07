1714

Mon Oct 04 2021 19:27:40 GMT+0100 (GMT+01:00)

  code-examples  javascript  prime factorization javascript  ?

function primeFactors(n) {
    var factors = [],
        divisor = 2;
    while (n > 2) {
        if (n % divisor == 0) {
            factors.push(divisor);
            n = n / divisor;
        } else {
            divisor++;
        }
    }
    return factors;
}

function primeFactors(n) {
    var factors = [],
        divisor = 2;
    while (n >= 2) {
        if (n % divisor == 0) {
            factors.push(divisor);
            n = n / divisor;
        } else {
            divisor++;
        }
    } //contains duplicates, you should Array.prototype.filter() them out   return factors; }

