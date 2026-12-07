680

Mon Oct 04 2021 19:25:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to Write a program that simulates a coin toss using random method of Javascript Math class  ?

var head = 1;
var tail = 2;
var toss = Math.random() * 2;
var floor = Math.floor(toss) if (floor === 0) {
    document.write("0 <br> Random Coin Value: Head")
} else if (floor === 1) {
    document.write("1 <br> Random Coin Value: Tails")
}

