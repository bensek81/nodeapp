750

Mon Oct 04 2021 19:25:22 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to get a randome element from a list in javascript  ?

let numList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let randomElem = numList[Math.floor(Math.random() * numList.length)];
console.log(randomElem);

