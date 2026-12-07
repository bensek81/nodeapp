1106

Mon Oct 04 2021 19:26:08 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript loop through object example  ?

Object.entries(obj).forEach(([key, value]) => console.log(key, value));
var person = {
    first_name: "johnny",
    last_name: "johnson",
    phone: "703-3424-1111"
};
for (var property in person) {
    console.log(property, ":", person[property]);
}
const object = {
    a: 1,
    b: 2,
    c: 3
};
for (const property in object) {
    console.log(`${property}: ${object[property]}`);
}

