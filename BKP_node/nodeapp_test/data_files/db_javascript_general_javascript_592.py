==============================
 calculate age js  
==============================
function getAge(dateString)  {     var today = new Date();     var birthDate = new Date(dateString);     var age = today.getFullYear() - birthDate.getFullYear();     var m = today.getMonth() - birthDate.getMonth();     if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate()))      {         age--;     }     return age; }
const calAge = (date) => new Date(Date.now() - new Date(date).getTime()).getFullYear() - 1970; 
// To calculate age: var year_born = prompt("Please enter your date of birth:", "Type here"); var d = new Date(); var n = d.getFullYear(); function getAge(birthYear){ 	var currentDate = new Date();     var currentYear = currentDate.getFullYear();     age = currentYear - birthYear;     return age; } calculatedAge = getAge(year_born); alert("Hello, " + "you are " + calculatedAge + " years old!");
function Person(dob) {   // [1] new Date(dateString)   this.birthday = new Date(dob); // transform birthday in date-object      this.calculateAge = function() {     // diff = now (in ms) - birthday (in ms)     // diff = age in ms     const diff = Date.now() - this.birthday.getTime();           // [2] new Date(value); -> value = ms since 1970     // = do as if person was born in 1970     // this works cause we are interested in age, not a year     const ageDate = new Date(diff);           // check: 1989 = 1970 + 19     console.log(ageDate.getUTCFullYear()); // 1989          // age = year if person was born in 1970 (= 1989) - 1970 = 19     return Math.abs(ageDate.getUTCFullYear() - 1970);   }; } var age =new Person('2000-1-1').calculateAge(); console.log(age); // 19 
calculate Age using Javascript
<!DOCTYPE html> <html> <head>   <meta charset="utf-8">   <title>JavaScript program to calculate age</title> </head> <body>  </body> </html>  
  
==============================
592 at  Tue Oct 12 2021 13:27:03 GMT+0100 (GMT+01:00)
==============================
