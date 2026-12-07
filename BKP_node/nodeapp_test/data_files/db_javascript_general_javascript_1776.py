==============================
 how to prepare key in object dyamically javascript  
==============================
function resolve(path, obj) {     return path.split('.').reduce(function(prev, curr) {         return prev ? prev[curr] : null     }, obj || self) } 
  
==============================
1776 at  Tue Oct 12 2021 13:29:07 GMT+0100 (GMT+01:00)
==============================
