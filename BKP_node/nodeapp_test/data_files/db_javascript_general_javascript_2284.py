==============================
 javascript foreach  
==============================
const avengers = ['thor', 'captain america', 'hulk']; avengers.forEach((item, index)=>{ 	console.log(index, item) })
var colors = ['red', 'blue', 'green'];  colors.forEach(function(color) {   console.log(color); });
/** 1. Use forEach and related */ var a = ["a", "b", "c"]; a.forEach(function(entry) {     console.log(entry); });  /** 2. Use a simple for loop */ var index; var a = ["a", "b", "c"]; for (index = 0; index < a.length; ++index) {     console.log(a[index]); }  /**3. Use for-in correctly*/ // `a` is a sparse array var key; var a = []; a[0] = "a"; a[10] = "b"; a[10000] = "c"; for (key in a) {     if (a.hasOwnProperty(key)  &&        // These checks are         /^0$|^[1-9]\d*$/.test(key) &&    // explained         key <= 4294967294                // below         ) {         console.log(a[key]);     } }  /** 4. Use for-of (use an iterator implicitly) (ES2015+) */ const a = ["a", "b", "c"]; for (const val of a) {     console.log(val); }  /** 5. Use an iterator explicitly (ES2015+) */ const a = ["a", "b", "c"]; const it = a.values(); let entry; while (!(entry = it.next()).done) {     console.log(entry.value); } 
let numbers = ['one', 'two', 'three', 'four'];  numbers.forEach((num) => {   console.log(num); });  // one   //two //three // four
const colors = ['blue', 'green', 'white'];  function iterate(item) {   console.log(item); }  colors.forEach(iterate); // logs "blue" // logs "green" // logs "white"
arr.forEach(function callback(currentValue, index, array) {     // tu iterador }[, thisArg]);
  
==============================
2284 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
