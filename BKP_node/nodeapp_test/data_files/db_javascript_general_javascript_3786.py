==============================
 on radio button change jquery  
==============================
$('input[type=radio][name=bedStatus]').change(function() {     if (this.value == 'allot') {         alert("Allot Thai Gayo Bhai");     }     else if (this.value == 'transfer') {         alert("Transfer Thai Gayo");     } });
Say you had radio buttons like these, for example:  <input type='radio' name='gender' value='Male'> <input type='radio' name='gender' value='Female'>    And you wanted to check the one with a value of "Male" onload if no radio is  checked:  $(function() {     var $radios = $('input:radio[name=gender]');     if($radios.is(':checked') === false) {         $radios.filter('[value=Male]').prop('checked', true);     } });
  
==============================
3786 at  Tue Oct 12 2021 13:32:35 GMT+0100 (GMT+01:00)
==============================
