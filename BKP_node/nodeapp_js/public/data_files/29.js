29

Tue Oct 12 2021 12:26:02 GMT+0000 (temps universel coordonné)

 .map for object javscript

var myObject = {
    'a': 1,
    'b': 2,
    'c': 3
};
Object.keys(myObject).map(function(key, index) {
    myObject[key] *= 2;
});
console.log(myObject); // => { 'a': 2, 'b': 4, 'c': 6 }

