==============================
 Find document with array that contains a specific value  
==============================
As favouriteFoods is a simple array of strings, you can just query that field directly:  PersonModel.find({ favouriteFoods: "sushi" }, ...);  model: person = {     name : String,     favoriteFoods : Array }
  
==============================
218 at  Mon Oct 11 2021 12:22:19 GMT+0100 (GMT+01:00)
==============================
