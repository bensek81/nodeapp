==============================
 javascript var dump  
==============================
//common way console.log(object);  //for non-browser srcipts console.log( JSON.stringify(object, null, 2) ); // spacing level = 2
function dump(obj) {  var out = '';  for (var i in obj) {  out += i + ": " + obj[i] + "\n";  } alert(out); }
dump(field.choices[i]);
  
==============================
2737 at  Tue Oct 12 2021 13:30:46 GMT+0100 (GMT+01:00)
==============================
