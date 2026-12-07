==============================
 call a function when page loads javascript  
==============================
window.onload = function() {   yourFunction(param1, param2); };
<body onload="yourFunction()"> </body>
window.onload = function() {   yourFunction(param1, param2); }; 
<script src="js/jquery-1.11.0.min.js" type="text/javascript"></script> <script type="text/javascript">      $(document).ready(function () {         yourFunction();     });     function yourFunction(){       //some code     } </script>
  
==============================
595 at  Tue Oct 12 2021 13:27:03 GMT+0100 (GMT+01:00)
==============================
