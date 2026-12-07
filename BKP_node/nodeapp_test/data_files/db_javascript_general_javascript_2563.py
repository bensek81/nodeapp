==============================
 javascript remove duplicate letters in a string  
==============================
function removeDuplicateCharacters(string) {   return string     .split('')     .filter(function(item, pos, self) {       return self.indexOf(item) == pos;     })     .join(''); } console.log(removeDuplicateCharacters('baraban'));
  
==============================
2563 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
