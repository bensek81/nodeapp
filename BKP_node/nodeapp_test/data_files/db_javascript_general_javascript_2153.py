==============================
 javascript click  
==============================
const element = document.querySelector('element'); element.click();
$( "#other" ).click(function() {   $( "#target" ).click(); }); 
var button = document.getElementById("button"); button.click();
// Create variable for what you are trying to click let button = document.querySelector("#IDofItem");  // Click the button  if (button) {   button.click(); } else {   console.log("Error"); }
<button onClick="alert('some thing to say');">click</button>
<script>   $(document).ready(function(){     $('#MyButton').click(function(){        CapacityChart();     });   }); </script>  <input type="button" value="Capacity Chart" id="MyButton" >
  
==============================
2153 at  Tue Oct 12 2021 13:29:46 GMT+0100 (GMT+01:00)
==============================
