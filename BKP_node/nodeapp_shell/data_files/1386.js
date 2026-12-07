1386

Mon Oct 04 2021 19:26:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  js even or  ?

function isEven(n) {
    return n % 2 == 0;
}

function isOdd(n) {
    return Math.abs(n % 2) == 1;
}
for (let count = 0; count <= 100; count++) {
    count % 2 == 0 ? console.log(`${count} is even`) : console.log(`${count} is odd`);;
}

