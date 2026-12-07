==============================
 javascript float to int  
==============================
function float2int (value) {      return value | 0;  }    float2int(3.75); //3 - always just truncates decimals    //other options  Math.floor( 3.75 );//3 - goes to floor , note (-3.75 = -4)  Math.ceil( 3.75 ); //4 - goes to ceiling, note (-3.75 = -3)  Math.round( 3.75 );//4 
var num = 1234 number.toString().length; // 4
var value = 2.9802453587962963; var wholeNum = Math.floor(value); console.log(wholeNum);  // output ==> 2
console.log(23.9 | 0);  // Result: 23 console.log(-23.9 | 0); // Result: -23 
// x = Number.MAX_SAFE_INTEGER/10 * -1 // -900719925474099.1  // value = x      // x=-900719925474099   x=-900719925474099.5 x=-900719925474099.6  Math.floor(value) // -900719925474099     -900719925474100     -900719925474100 Math.ceil(value)  // -900719925474099     -900719925474099     -900719925474099 Math.round(value) // -900719925474099     -900719925474099     -900719925474100 Math.trunc(value) // -900719925474099     -900719925474099     -900719925474099 parseInt(value)   // -900719925474099     -900719925474099     -900719925474099 value | 0         // -858993459           -858993459           -858993459 ~~value           // -858993459           -858993459           -858993459 value >> 0        // -858993459           -858993459           -858993459 value >>> 0       //  3435973837           3435973837           3435973837 value - value % 1 // -900719925474099     -900719925474099     -900719925474099 
var myInt = 69420  1+1//int 1+"1"//string
  
==============================
2276 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
