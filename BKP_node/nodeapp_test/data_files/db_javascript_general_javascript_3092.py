==============================
 jquery when you typing in input  
==============================
$('input[name="noofppl"]').keyup(function(){   console.log($(this).val()); });
jQuery(function($) {   var $firstname = $('input[name="firstname"]');   var $lastname = $('input[name="lastname"]');   var $fullname = $('input[name="fullname"]');    $firstname.add($lastname).keyup(function() {     $fullname.val($firstname.val() + ' ' + $lastname.val());   }); });
  
==============================
3092 at  Tue Oct 12 2021 13:31:23 GMT+0100 (GMT+01:00)
==============================
