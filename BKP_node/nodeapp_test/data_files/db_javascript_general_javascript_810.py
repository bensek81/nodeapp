==============================
 convert a string to html element in js  
==============================
/**  * Convert a template string into HTML DOM nodes  * @param  {String} str The template string  * @return {Node}       The template HTML  */ var stringToHTML = function (str) { 	var parser = new DOMParser(); 	var doc = parser.parseFromString(str, 'text/html'); 	return doc.body; }; 
   <div style="border:1px solid black; margin-top:20px; height:500px; overflow:scroll;" id="messageBox" >                         <div class="row " style="border: 1px solid black; margin:10px; ">                             <p style="float: left;">User Name : </p> <p style="margin-left:2px; float: left;"> Message content</p>                         </div>                     </div>
  
==============================
810 at  Tue Oct 12 2021 13:27:26 GMT+0100 (GMT+01:00)
==============================
