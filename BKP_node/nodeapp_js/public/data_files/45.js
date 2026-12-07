45

Tue Oct 12 2021 12:26:04 GMT+0000 (temps universel coordonné)

 Basic JavaScript: Use Recursion to Create a Countdown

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

