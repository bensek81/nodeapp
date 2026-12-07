1433

Mon Oct 04 2021 19:27:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  js loop through associative array  ?

var months = [];
months["jan"] = "January";
months["feb"] = "February";
months["mar"] = "march";
for (var key in months) {
    var value = months[key];
    console.log(key, value);
}

