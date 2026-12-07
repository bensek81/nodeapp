==============================
 Write a function that accepts an array of 10 integers (between 0 and 9), that returns a string of those numbers in the form of a phone number.  
==============================
function createPhoneNumber(numbers){   var format = "(xxx) xxx-xxxx";      for(var i = 0; i < numbers.length; i++)   {     format = format.replace('x', numbers[i]);   }      return format; }
  
==============================
301 at  Tue Oct 12 2021 13:26:32 GMT+0100 (GMT+01:00)
==============================
