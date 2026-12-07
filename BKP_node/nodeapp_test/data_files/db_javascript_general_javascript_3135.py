==============================
 js check if dom element exists  
==============================
var element = document.getElementById("test");     //If it isn't "undefined" and it isn't "null", then it exists. if(typeof(element) != 'undefined' && element != null){     alert('Element exists'); } else{ 	alert('Element does not exist'); } 
var myElement = document.getElementById("myElementID");    if(!myElement){      //#myElementID element DOES NOT exist  }    if(myElement){      //#myElementID element DOES exists  }
  
==============================
3135 at  Tue Oct 12 2021 13:31:27 GMT+0100 (GMT+01:00)
==============================
