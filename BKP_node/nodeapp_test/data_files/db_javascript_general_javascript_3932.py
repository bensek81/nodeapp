==============================
 random int between two numbers javascript  
==============================
// Between any two numbers Math.floor(Math.random() * (max - min + 1)) + min;  // Between 0 and max Math.floor(Math.random() * (max + 1));  // Between 1 and max Math.floor(Math.random() * max) + 1;
function randomInRange(min, max) { 	return Math.floor(Math.random() * (max - min + 1) + min); }
Math.floor(Math.random() * (max - min + 1)) + min;  // Between 0 and max Math.floor(Math.random() * (max + 1));  // Between 1 and max Math.floor(Math.random() * max) + 1;
  
==============================
3932 at  Tue Oct 12 2021 13:32:49 GMT+0100 (GMT+01:00)
==============================
