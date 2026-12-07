15

Mon Oct 04 2021 19:23:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  Basic JavaScript: Use Recursion to Create a Countdown  ?

function countdown(n) {
    if (n < 1) {
        return [];
    } else {
        const arr = countdown(n - 1);
        arr.unshift(n);
        return arr;
    }
}
console.log(countdown(5)); // [5, 4, 3, 2, 1]

