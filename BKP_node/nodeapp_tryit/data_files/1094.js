1094

Mon Oct 04 2021 19:26:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript length of number  ?

x.toString().length // x is a number
var number = 773;
number.toString().length;
var num = 1234 number.toString().length; // 4
var num = 1024,
    str = num.toString(),
    len = str.length;
console.log(len);
export function numberLength(number) {
    let length = 0;
    let n = Math.abs(number);
    do {
        n /= 10;
        length++;
    } while (n >= 1);
    return length;
}
export default numberLength;

