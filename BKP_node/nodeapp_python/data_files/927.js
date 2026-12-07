927

Mon Oct 04 2021 19:25:42 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript-find-json-value  ?

var data = [{
    name: "Afghanistan",
    code: "AF"
}, {
    name: "Åland Islands",
    code: "AX"
}, {
    name: "Albania",
    code: "AL"
}, {
    name: "Algeria",
    code: "DZ"
}];
let country = data.find(el => el.code === "AL"); // => {name: "Albania", code: "AL"} console.log(country["name"]);

