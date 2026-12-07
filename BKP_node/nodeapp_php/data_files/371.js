371

Mon Oct 04 2021 19:24:38 GMT+0100 (GMT+01:00)

  code-examples  javascript  count the total number of digits of a number in javascript  ?

const count = n => String((Math.abs(n))).length;
count(123); // ➞ 3 count(-45678); // ➞ 5 count(8912); // ➞ 4

