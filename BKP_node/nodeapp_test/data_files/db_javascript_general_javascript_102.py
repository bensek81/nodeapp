==============================
 Find document with array that contains a specific value  
==============================
As favouriteFoods is a simple array of strings, you can just query that field directly:  PersonModel.find({ favouriteFoods: "sushi" }, ...);  model: person = {     name : String,     favoriteFoods : Array }
  
==============================
102 at  Tue Oct 12 2021 13:26:10 GMT+0100 (GMT+01:00)
==============================
