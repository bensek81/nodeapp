991

Mon Oct 04 2021 19:25:49 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript copy an object without reference  ?

var obj = {
    a: 25,
    b: 50,
    c: 75
};
var A = Object.create(obj);
var B = Object.create(obj);
A.a = 30;
B.a = 40;
alert(obj.a + " " + A.a + " " + B.a); // 25 30 40

