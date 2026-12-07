1021

Mon Oct 04 2021 19:25:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript enumerate object properties  ?

var person = {
    first_name: "johnny",
    last_name: "johnson",
    phone: "703-3424-1111"
};
for (var property in person) {
    console.log(property, ":", person[property]);
}

