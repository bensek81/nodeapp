62

Mon Oct 04 2021 19:24:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  JS search JSON  ?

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
var results = [];
var searchField = "name";
var searchVal = "my Name";
for (var i = 0; i < obj.list.length; i++) {
    if (obj.list[i][searchField] == searchVal) {
        results.push(obj.list[i]);
    }
}

