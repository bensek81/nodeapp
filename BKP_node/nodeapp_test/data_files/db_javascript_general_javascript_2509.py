==============================
 javascript random char  
==============================
var characters = 'abcdefghijklmnopqrstuvwxyz0123456789'; var result = "" var chaactersLength = characters.length;  for ( var i = 0; i < 5 ; i++ ) {     result += characters.charAt(Math.floor(Math.random() * chaactersLength)); }  console.log(result)
const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; function generateRandomCode(){     let result = ""     let charactersLength = characters.length;     for ( var i = 0; i < 6 ; i++ ) {         result += characters.charAt(Math.floor(Math.random() * charactersLength));     }     return result }
  
==============================
2509 at  Tue Oct 12 2021 13:30:24 GMT+0100 (GMT+01:00)
==============================
