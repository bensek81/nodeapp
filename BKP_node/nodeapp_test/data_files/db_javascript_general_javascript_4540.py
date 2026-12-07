==============================
 toString random number  
==============================
function makeid(length) {     var result           = '';     var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';     var charactersLength = characters.length;     for ( var i = 0; i < length; i++ ) {       result += characters.charAt(Math.floor(Math.random() *   charactersLength));    }    return result; }  console.log(makeid(5));
  
==============================
4540 at  Tue Oct 12 2021 13:33:50 GMT+0100 (GMT+01:00)
==============================
