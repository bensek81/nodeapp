1533

Mon Oct 04 2021 19:27:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  loop json  ?

const p = {
    "p1": "value1",
    "p2": "value2",
    "p3": "value3"
};
for (let [key, value] of Object.entries(p)) {
    console.log(`${key}: ${value}`);
}
var p = {
    0: "value1",
    "b": "value2",
    key: "value3"
};
for (var key of Object.keys(p)) {
    console.log(key + " -> " + p[key])
}

