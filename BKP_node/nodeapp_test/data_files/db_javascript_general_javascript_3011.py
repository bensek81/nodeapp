==============================
 jquery remove required attribute  
==============================
$('#edit-submitted-first-name').removeAttr('required');
$("button").click(() => {   $("div").removeAttr("id"); // <div id='12' class='nice'></div> --> <div class='nice'></div> });
//jQuery option 1 $('#fieldToRemove').prop('required',false);  //jQuery option 2 $('#fieldToRemove').removeAttr('required');  //with querySelector document.querySelector('#fieldToRemove').required = false;
  
==============================
3011 at  Tue Oct 12 2021 13:31:14 GMT+0100 (GMT+01:00)
==============================
