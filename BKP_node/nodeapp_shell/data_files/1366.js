1366

Mon Oct 04 2021 19:26:54 GMT+0100 (GMT+01:00)

  code-examples  javascript  js clamp  ?

function clamp(n, min, max) {
    if (n > max) {
        return max;
    } else if (n < min) {
        return min
    } else {
        return n;
    }
} //clamp(202, 1,100); //returns 100 //clamp(50,1,100); //returns 50 //clamp(-3,1,100); //returns 1

