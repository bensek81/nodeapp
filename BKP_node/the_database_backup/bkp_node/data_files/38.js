38

Mon Oct 04 2021 19:23:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  Find document with array that contains a specific value  ?

As favouriteFoods is a simple array of strings, you can just query that field directly: PersonModel.find({
    favouriteFoods: "sushi"
}, ...);
model: person = {
    name: String,
    favoriteFoods: Array
}

