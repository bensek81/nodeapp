==============================
 how to make data title case in discord js  
==============================
function titleCase(str) {     return str         .split(' ')         .map((word) => word[0].toUpperCase() + word.slice(1).toLowerCase())         .join(' '); } console.log(titleCase("I'm a little tea pot")); // I'm A Little tea Pot 
  
==============================
1759 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
