==============================
 imagen de url a base64  
==============================
toDataURL('/images/Negativo_Leve.svg', function(dataUrl) { 	console.log('RESULT:', dataUrl) });  function toDataURL(url, callback) { 	var xhr = new XMLHttpRequest(); 	xhr.onload = function() { 		var reader = new FileReader(); 		reader.onloadend = function() { 			callback(reader.result); 		} 		reader.readAsDataURL(xhr.response); 	}; 	xhr.open('GET', url); 	xhr.responseType = 'blob'; 	xhr.send(); }
  
==============================
1922 at  Tue Oct 12 2021 13:29:23 GMT+0100 (GMT+01:00)
==============================
