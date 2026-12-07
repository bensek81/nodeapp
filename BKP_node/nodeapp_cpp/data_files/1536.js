1536

Mon Oct 04 2021 19:27:17 GMT+0100 (GMT+01:00)

  code-examples  javascript  loop through object and get a certain values  ?

var myObj = {
    foo: "bar",
    baz: "baz"
};
Object.values(myObj).map((val) => {
    console.log(val);
}) // "bar" "baz"

