==============================
 option selected jquery  
==============================
$(document).ready(function() {     $("#gate option[value='Gateway 2']").prop('selected', true);     // you need to specify id of combo to set right combo, if more than one combo }); 
BY LOVE $("#Id option:selected").text()
$("select.country").change(function(){   var selectedCountry = $(this).children("option:selected").val();   alert("You have selected the country - " + selectedCountry); });
$('select option[value=8272]').attr('selected', '');
<select id="myselect">     <option value="1">Mr</option>     <option value="2" selected="selected">Mrs</option>     <option value="3">Ms</option>     <option value="4">Dr</option>     <option value="5">Prof</option> </select>  <script>   alert($( "#myselect" ).val()); //alert '2'   //OR   alert($( "#myselect option:selected" ).attr('value')); //alert '2'      //Use this if you want to get the label and not the value   alert($( "#myselect option:selected" ).text()); //alert 'Mrs' </script>
$("#id option:selected").text();
  
==============================
3813 at  Tue Oct 12 2021 13:32:38 GMT+0100 (GMT+01:00)
==============================
