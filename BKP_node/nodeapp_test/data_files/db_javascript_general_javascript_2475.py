==============================
 javascript multiply arguments  
==============================
const mul = (...args) => args.reduce((a, b) => a * b);  // Example mul(1, 2, 3, 4);    // 24
function sum(...numbers) { 	return numbers.reduce((accumulator, current) => { 		return accumulator += current; 	}); };   sum(1,2) // 3 sum(1,2,3,4,5) // 15
  
==============================
2475 at  Tue Oct 12 2021 13:30:20 GMT+0100 (GMT+01:00)
==============================
