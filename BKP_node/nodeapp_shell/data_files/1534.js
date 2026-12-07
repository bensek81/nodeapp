1534

Mon Oct 04 2021 19:27:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  loop over keys in object javascript  ?

Object.entries(obj).forEach(([key, value]) => console.log(key, value));
Object.keys(obj).forEach(function(key) {
    console.log(key, obj[key]);
});
for (var property in object) {
    if (object.hasOwnProperty(property)) { // Do things here   } } 
        var obj = {
            first: "John",
            last: "Doe"
        };
        Object.keys(obj).forEach(function(key) {
            console.log(key, obj[key]);
        });
        var person = {
            first_name: "johnny",
            last_name: "johnson",
            phone: "703-3424-1111"
        };
        for (var property in person) {
            console.log(property, ":", person[property]);
        }
        const fruits = {
            apple: 28,
            orange: 17
        }
        for (key in fruits) {
            console.log(key)
        }

