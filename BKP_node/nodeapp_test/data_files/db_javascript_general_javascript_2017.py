==============================
 jQuery checkbox changed event  
==============================
//jQuery listen for checkbox change  $("#myCheckBoxID").change(function() {      if(this.checked) {          //I am checked      }else{          //I'm not checked      }  });
$('input[type="checkbox"]').change(function() {     alert ("The element with id " + this.id + " changed."); });
  
==============================
2017 at  Tue Oct 12 2021 13:29:32 GMT+0100 (GMT+01:00)
==============================
