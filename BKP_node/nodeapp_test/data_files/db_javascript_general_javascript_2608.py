==============================
 javascript rgb to hex  
==============================
function rgbToHex(r, g, b) {   return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }  function hexToRgb(hex) {   var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);   if(result){       var r= parseInt(result[1], 16);       var g= parseInt(result[2], 16);       var b= parseInt(result[3], 16);       return r+","+g+","+b;//return 23,14,45 -> reformat if needed    }    return null; } console.log(rgbToHex(10, 54, 120)); //#0a3678 console.log(hexToRgb("#0a3678"));//"10,54,120"
function hexToRgb(hex){ 	var result = /^#?([a-f\d]{2}])([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);   	  	return result ? {     	r: parseInt(result[1],  16);       	g: parseInt(result[2],  16);   		b: parseInt(result[3],  16);     } : null; } var hex = "#0a3678"; console.log(hexToRgb(hex).r+","+hexToRgb(hex).g+","+hexToRgb(hex).b);//10,54,120
function hexToRgb(hex) {   // Expand shorthand form (e.g. "03F") to full form (e.g. "0033FF")   var shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;   hex = hex.replace(shorthandRegex, function(m, r, g, b) {     return r + r + g + g + b + b;   });    var result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);   return result ? [     parseInt(result[1], 16),     parseInt(result[2], 16),     parseInt(result[3], 16)   ] : null; }  alert(hexToRgb("#0033ff").g); // "51"; alert(hexToRgb("#03f").g); // "51";
  
==============================
2608 at  Tue Oct 12 2021 13:30:34 GMT+0100 (GMT+01:00)
==============================
