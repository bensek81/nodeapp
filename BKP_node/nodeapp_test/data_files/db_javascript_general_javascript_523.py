==============================
 autogenrate 12 characters javascript  
==============================
function makeid(length) {     var result           = [];     var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';     var charactersLength = characters.length;     for ( var i = 0; i < length; i++ ) {       result.push(characters.charAt(Math.floor(Math.random() *   charactersLength)));    }    return result.join(''); }  console.log(makeid(5));
  
==============================
523 at  Tue Oct 12 2021 13:26:55 GMT+0100 (GMT+01:00)
==============================
