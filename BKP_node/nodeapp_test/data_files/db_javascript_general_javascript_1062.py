==============================
 double question mark javascript  
==============================
//Similar to || but only returns the right-hand operand if the left-hand is null or undefined 0 ?? "other" // 0 false ?? "other" // false null ?? "other" // "other" undefined ?? "other" // "other"
let a = null; const b = a ?? -1;		// Same as b = ( a != null ? a : -1 ); console.log(b);		  	// output: -1 //OR IF let a = 9; const b = a ?? -1; console.log(b);  		// output: 9  //PS.,VERY CLOSE TO '||' OPERATION IN FUNCTION, BY NOT THE SAME
  
==============================
1062 at  Tue Oct 12 2021 13:27:52 GMT+0100 (GMT+01:00)
==============================
