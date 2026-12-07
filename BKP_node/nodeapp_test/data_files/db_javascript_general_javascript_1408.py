==============================
 get selected option jquery  
==============================
 <select id="myselect">     <option value="1">Mr</option>     <option value="2">Mrs</option>     <option value="3">Ms</option>     <option value="4">Dr</option>     <option value="5">Prof</option> </select>  <script> $( "#myselect option:selected" ).val(); </script>
$('#id option:selected').text()
$( "#myselect option:selected" ).text();
 $("#mySelect option:selected").html();
$("select.your-select").change(function(){  	$(this).children("option:selected").val(); });
$("select.country").change(function(){   var selectedCountry = $(this).children("option:selected").val();   alert("You have selected the country - " + selectedCountry); });
  
==============================
1408 at  Tue Oct 12 2021 13:28:31 GMT+0100 (GMT+01:00)
==============================
