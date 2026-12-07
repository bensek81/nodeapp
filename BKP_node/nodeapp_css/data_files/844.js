844

Mon Oct 04 2021 19:25:32 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to zip two arrays in javascript  ?

let ladies = ["Elise", "Mary"]
let gentlemen = ["John", "Rick"]
var doubleDate = ladies.map(function(lady, i) {
    return [lady, gentlemen[i]];
});
console.log(doubleDate)

