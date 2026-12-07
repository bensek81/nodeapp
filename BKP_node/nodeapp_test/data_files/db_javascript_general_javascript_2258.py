==============================
 javascript event listener checkbox  
==============================
//js var checkbox = document.querySelector("input[name=checkbox]");  checkbox.addEventListener( 'change', function() {     if(this.checked) {         // Checkbox is checked..     } else {         // Checkbox is not checked..     } });  //jquery $('input[name=checkbox]').change(function(){     if($(this).is(':checked')) {         // Checkbox is checked..     } else {         // Checkbox is not checked..     } });
checkbox = document.getElementById('conducted');  checkbox.addEventListener('change', e => {      if(e.target.checked){         //do something     }  }); 
  
==============================
2258 at  Tue Oct 12 2021 13:29:56 GMT+0100 (GMT+01:00)
==============================
