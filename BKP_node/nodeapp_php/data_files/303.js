303

Mon Oct 04 2021 19:24:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  check length of number javascript  ?

x.toString().length // x is a number
var number = 773;
number.toString().length;
var num = 1234 number.toString().length; // 4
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

