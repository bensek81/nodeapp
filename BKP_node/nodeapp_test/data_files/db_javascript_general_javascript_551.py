==============================
 blood group regex  
==============================
const validBloodGroupRegex = /^(A|B|AB|O)[+-]$/i; // Here i is to ignore case sensitivity const validBloodGroupString = 'AB+'; const invalidBloodGroupString = 'BC+';  // Returns true console.log(validBloodGroupRegex.test(validBloodGroupString))  // Returns false console.log(validBloodGroupRegex.test(invalidBloodGroupString))
  
==============================
551 at  Tue Oct 12 2021 13:26:58 GMT+0100 (GMT+01:00)
==============================
