==============================
 js appendchild wait for callback  
==============================
function injectScript(src,callback){ 	var script = document.createElement('script');         script.src = src;         script.onload=function(){             callback();         }         document.head.appendChild(script); } injectScript('https://www.mysite.com/somescript.js', function(){ 	//the script is now all loaded });
  
==============================
3109 at  Tue Oct 12 2021 13:31:24 GMT+0100 (GMT+01:00)
==============================
