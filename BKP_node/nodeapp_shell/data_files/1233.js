1233

Mon Oct 04 2021 19:26:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript var dump  ?

//common way console.log(object);  //for non-browser srcipts console.log( JSON.stringify(object, null, 2) ); // spacing level = 2
function dump(obj) {
    var out = ';  for (var i in obj) {  out += i + ": " + obj[i] + "
    ";  } alert(out); }
    dump(field.choices[i]);

