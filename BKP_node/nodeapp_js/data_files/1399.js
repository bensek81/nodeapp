1399

Mon Oct 04 2021 19:26:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  js functions inside of objects  ?

var person = {
    name: "Fred",
    sayName: function() {
        console.log(this.name);
    }
};
person.sayName();

