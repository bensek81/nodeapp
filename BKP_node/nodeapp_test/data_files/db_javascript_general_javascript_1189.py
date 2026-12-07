==============================
 file get contents in  javascript  
==============================
$.post('phppage.php', { url: url }, function(data) {     document.getElementById('somediv').innerHTML = data;         }); 
//Or You can use php.js library. Which allow some php functions for javascript.  //file_get_contents() function one of them.  <script> 	var data = file_get_contents('Your URL'); </script>  //You can find more info about php.js : http://phpjs.org/ 
  
==============================
1189 at  Tue Oct 12 2021 13:28:08 GMT+0100 (GMT+01:00)
==============================
