1104

Mon Oct 04 2021 19:26:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript loop through class elements  ?

var els = document.getElementsByClassName("myClass");
for (var i = 0; i < els.length; i++) {
    console.log(els[i]);
}
var person = {
    first_name: "johnny",
    last_name: "johnson",
    phone: "703-3424-1111"
};
for (var property in person) {
    console.log(property, ":", person[property]);
}
var myElements = document.getElementsByClassName("some_class_name");
for (var i = 0; i < myElements.length; i++) {
    console.log(myElements[i]);
}

