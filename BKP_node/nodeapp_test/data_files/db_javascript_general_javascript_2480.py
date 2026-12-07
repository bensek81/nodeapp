==============================
 javascript object includes  
==============================
const person = {   first_name: "Sam",   last_name: "Bradley" };  Object.values(person).includes("Bradley");
[1, 2, 3].includes(2);     // true [1, 2, 3].includes(4);     // false [1, 2, 3].includes(3, 3);  // false [1, 2, 3].includes(3, -1); // true [1, 2, NaN].includes(NaN); // true
let fruits = ["Banana", "Orange", "Apple", "Mango"]; let do_contain = fruits.includes("Mango"); // contain: true
  
==============================
2480 at  Tue Oct 12 2021 13:30:21 GMT+0100 (GMT+01:00)
==============================
