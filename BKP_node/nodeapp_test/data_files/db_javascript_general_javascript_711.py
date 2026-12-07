==============================
 checkbox click event jquery  
==============================
//using plane javascript   if(document.getElementById('on_or_off_checkbox').checked) {      //I am checked  }     //using jQuery  if($('#on_or_off_checkbox').is(':checked')){      //I am checked  }
$('.myCheckbox').prop('checked', true); $('.myCheckbox').prop('checked', false);
$(document).ready(function() {     //set initial state.     $('#textbox1').val($(this).is(':checked'));      $('#checkbox1').change(function() {         if($(this).is(":checked")) {             var returnVal = confirm("Are you sure?");             $(this).attr("checked", returnVal);         }         $('#textbox1').val($(this).is(':checked'));             }); });
$('#grepperRocks').prop('checked', true);
$('input[type="checkbox"]').click(function(){   if($(this).is(":checked")){     //input element where you put value     $("#isClicked").val("Yes");     // console.log($("#isClicked").val());                 }   else if($(this).is(":not(:checked)")){     $("#isClicked").val("");     //  console.log( $("#isClicked").val());   } });
$(document).ready(function() {   //set initial state.   $('#textbox1').val($(this).is(':checked'));    $('#checkbox1').change(function() {     $('#textbox1').val($(this).is(':checked'));   });    $('#checkbox1').click(function() {     if (!$(this).is(':checked')) {       return confirm("Are you sure?");     }   }); });
  
==============================
711 at  Tue Oct 12 2021 13:27:15 GMT+0100 (GMT+01:00)
==============================
