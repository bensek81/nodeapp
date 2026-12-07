809

Mon Oct 04 2021 19:25:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to remove duplicate array object in javascript  ?

let person = [{
    name: "john"
}, {
    name: "jane"
}, {
    name: "imelda"
}, {
    name: "john"
}];

function removeDuplicates(data, key) {
    return [...new Map(data.map(item => [key(item), item])).values()]
};
console.log(removeDuplicates(person, item => item.name));
let person = [{
    name: "john"
}, {
    name: "jane"
}, {
    name: "imelda"
}, {
    name: "john"
}, {
    name: "jane"
}];
const data = Array.from(new Set(person.map(JSON.stringify))).map(JSON.parse);
console.log(data);
const addresses = [...]; // Some array I got from async call  const uniqueAddresses = Array.from(new Set(addresses.map(a => a.id)))  .map(id => {    return addresses.find(a => a.id === id)  })
let days = ["senin", "senin", "selasa", "selasa", "rabu", "kamis", "rabu"];
let fullname = [{
    name: "john"
}, {
    name: "jane"
}, {
    name: "imelda"
}, {
    name: "john"
}, {
    name: "jane"
}]; // REMOVE DUPLICATE FOR ARRAY LITERAL const arrOne = new Set(days); console.log(arrOne);  const arrTwo = days.filter((item, index) => days.indexOf(item) == index); console.log(arrTwo);   // REMOVE DUPLICATE FOR ARRAY OBJECT const arrObjOne = [...new Map(person.map(item => [JSON.stringify(item), item])).values()]; console.log(arrObjOne);  const arrObjTwo = Array.from(new Set(person.map(JSON.stringify))).map(JSON.parse); console.log(arrObjTwo);
let person = [{
    name: "john"
}, {
    name: "jane"
}, {
    name: "imelda"
}, {
    name: "john"
}, {
    name: "jane"
}];
const obj = [...new Map(person.map(item => [JSON.stringify(item), item])).values()];
console.log(obj);
var arrayWithDuplicates = [{
    "type": "LICENSE",
    "licenseNum": "12345",
    state: "NV"
}, {
    "type": "LICENSE",
    "licenseNum": "A7846",
    state: "CA"
}, {
    "type": "LICENSE",
    "licenseNum": "12345",
    state: "OR"
}, {
    "type": "LICENSE",
    "licenseNum": "10849",
    state: "CA"
}, {
    "type": "LICENSE",
    "licenseNum": "B7037",
    state: "WA"
}, {
    "type": "LICENSE",
    "licenseNum": "12345",
    state: "NM"
}];

function removeDuplicates(originalArray, prop) {
    var newArray = [];
    var lookupObject = {};
    for (var i in originalArray) {
        lookupObject[originalArray[i][prop]] = originalArray[i];
    }
    for (i in lookupObject) {
        newArray.push(lookupObject[i]);
    }
    return newArray;
}
var uniqueArray = removeDuplicates(arrayWithDuplicates, "licenseNum");
console.log("uniqueArray is: " + JSON.stringify(uniqueArray));

