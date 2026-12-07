1109

Mon Oct 04 2021 19:26:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript looping through object  ?

Object.entries(obj).forEach(([key, value]) => console.log(key, value));
for (var property in object) {
    if (object.hasOwnProperty(property)) { // Do things here   } } 
        const fruits = {
            apple: 28,
            orange: 17,
            pear: 54,
        }
        const keys = Object.keys(fruits) console.log(keys) // [apple, orange, pear] 
        const fruits = {
            apple: 28,
            orange: 17,
            pear: 54,
        }
        const entries = Object.entries(fruits) console.log(entries) // [ //   [apple, 28], //   [orange, 17], //   [pear, 54] // ] 
        for (const [fruit, count] of entries) {
            console.log(`There are ${count} ${fruit}s`)
        } // Result // There are 28 apples // There are 17 oranges // There are 54 pears 
        const fruits = {
            apple: 28,
            orange: 17,
            pear: 54,
        }
        const values = Object.values(fruits) console.log(values) // [28, 17, 54]

