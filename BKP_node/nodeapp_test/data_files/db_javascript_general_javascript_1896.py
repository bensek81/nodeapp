==============================
 html string to html  
==============================
/**  * Convert a template string into HTML DOM nodes  * @param  {String} str The template string  * @return {Node}       The template HTML  */ var stringToHTML = function (str) { 	var parser = new DOMParser(); 	var doc = parser.parseFromString(str, 'text/html'); 	return doc.body; }; 
  
==============================
1896 at  Tue Oct 12 2021 13:29:20 GMT+0100 (GMT+01:00)
==============================
