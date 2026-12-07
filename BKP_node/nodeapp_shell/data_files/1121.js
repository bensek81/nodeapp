1121

Mon Oct 04 2021 19:26:11 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript object includes  ?

const person = {
    first_name: "Sam",
    last_name: "Bradley"
};
Object.values(person).includes("Bradley");
[1, 2, 3].includes(2); // true [1, 2, 3].includes(4);     // false [1, 2, 3].includes(3, 3);  // false [1, 2, 3].includes(3, -1); // true [1, 2, NaN].includes(NaN); // true
let fruits = ["Banana", "Orange", "Apple", "Mango"];
let do_contain = fruits.includes("Mango"); // contain: true

