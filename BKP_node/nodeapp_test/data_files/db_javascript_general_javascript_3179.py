==============================
 js element exists  
==============================
var element = document.getElementById("test");     //If it isn't "undefined" and it isn't "null", then it exists. if(typeof(element) != 'undefined' && element != null){     alert('Element exists'); } else{ 	alert('Element does not exist'); } 
var myElement = document.getElementById("myElementID");    if(!myElement){      //#myElementID element DOES NOT exist  }    if(myElement){      //#myElementID element DOES exists  }
 var myEle = document.getElementById("myElement");     if(myEle){         var myEleValue= myEle.value;     } 
<div id="test">Example DIV element.</div>   <script>     //Attempt to get the element using document.getElementById     var element = document.getElementById("test");       //If it isn't "undefined" and it isn't "null", then it exists.     if(typeof(element) != 'undefined' && element != null){         alert('Element exists!');     } else{         alert('Element does not exist!');     } </script> 
  
==============================
3179 at  Tue Oct 12 2021 13:31:31 GMT+0100 (GMT+01:00)
==============================
