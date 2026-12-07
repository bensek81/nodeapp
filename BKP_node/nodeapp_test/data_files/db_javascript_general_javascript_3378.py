==============================
 js string only positive float numbers  
==============================
if ("10".match(/^(?!0\d)\d*(\.\d+)?$/)) { 	console.log('match') } // expected output: 'match'  // matches 	// 10.0 	// 0.10 	// 123.456 // Does not match 	// a1 	// 00.10
  
==============================
3378 at  Tue Oct 12 2021 13:31:51 GMT+0100 (GMT+01:00)
==============================
