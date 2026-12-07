==============================
 javascript-find-json-value  
==============================
var data=[{name:"Afghanistan",code:"AF"},{name:"&Aring;land Islands",code:"AX"},{name:"Albania",code:"AL"},{name:"Algeria",code:"DZ"}];  let country = data.find(el => el.code === "AL"); // => {name: "Albania", code: "AL"} console.log(country["name"]);
  
==============================
2042 at  Tue Oct 12 2021 13:29:35 GMT+0100 (GMT+01:00)
==============================
