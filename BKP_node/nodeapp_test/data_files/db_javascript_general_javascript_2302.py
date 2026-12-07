==============================
 javascript generate uuid  
==============================
function uuid(){     var dt = new Date().getTime();     var uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {         var r = (dt + Math.random()*16) | 0;         dt = Math.floor(dt/16);         return (c=='x' ? r :(r&0x3|0x8)).toString(16);     });     return uuid; }  
function uuidv4() {   return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {     var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);     return v.toString(16);   }); }  console.log(uuidv4());
function uuid() {    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {      var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);      return v.toString(16);    });  }    var userID=uuid();//something like: "ec0c22fa-f909-48da-92cb-db17ecdb91c5" 
  uuidv4() {     return 'xxxxxxxxxxxxxxxxxxxxxxxxxxxx'.replace(/[xy]/g, (c) => {       var r = (Math.random() * 16) | 0,         v = c == 'x' ? r : (r & 0x3) | 0x8;       return v.toString(16);     });   }
function uuidv4() {   return ([1e7]+-1e3+-4e3+-8e3+-1e11).replace(/[018]/g, c =>     (c ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> c / 4).toString(16)   ); }  console.log(uuidv4());
  
==============================
2302 at  Tue Oct 12 2021 13:30:02 GMT+0100 (GMT+01:00)
==============================
