==============================
 input enter button js  
==============================
   // Get the input field var input = document.getElementById("myInput");     input.addEventListener("keyup", (event) => {     if (event.key === "Enter") {         // Cancel the default action, if needed         event.preventDefault();         // Trigger the button element with a click         document.getElementById("myBtn").click();     } })
<form>     <input id="myInput" placeholder="Some text.." value="">     <input type="submit" id="myBtn" value="Submit"> </form>  <script> var input = document.getElementById("myInput"); input.addEventListener("keyup", function(event) {     if (event.keyCode === 13) {         event.preventDefault();         document.getElementById("myBtn").click();     } }); </script> 
  
==============================
1952 at  Tue Oct 12 2021 13:29:26 GMT+0100 (GMT+01:00)
==============================
