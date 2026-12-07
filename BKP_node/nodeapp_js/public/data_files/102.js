102

Tue Oct 12 2021 12:26:10 GMT+0000 (temps universel coordonné)

 Find document with array that contains a specific value

As favouriteFoods is a simple array of strings, you can just query that field directly: PersonModel.find({
    favouriteFoods: "sushi"
}, ...);
model: person = {
    name: String,
    favoriteFoods: Array
}

