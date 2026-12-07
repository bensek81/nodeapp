==============================
 javascript get ip  
==============================
fetch('https://api.ipify.org/?format=json')   .then(response => response.json()) // Returns  {  "ip": "user_ip" }
import("https://api.ipify.org?format=jsonp&callback=getIP"); function getIP(json) { alert(`Your IP Address is ${json.ip}`) }
// You can't extract the the public ip from with in the browser // but you CAN use a third party, there are a lot of them out there // I use www.ipify.org/  // because, according to them: // // 1. You can use it without limit (even if you're doing millions of  //    requests per minute).  // 2. ipify is completely open source (check out the GitHub repository).  //Here's a WORKING JS EXAMPLE:  <script> function getIP(json) {   alert("My public IP address is: " + json.ip); } </script> <script src="https://api.ipify.org?format=jsonp&callback=getIP"></script>  // as seperate script tag <script type="application/javascript" src="https://api.ipify.org?format=jsonp&callback=getIP"> </script>  
<script type="application/javascript">   function getIP(json) {     document.write("My public IP address is: ", json.ip);   } </script>  <script type="application/javascript" src="https://api.ipify.org?format=jsonp&callback=getIP"></script>
fetch('https://api.ipify.org?format=json')     .then(results => results.json())         .then(data => console.log(data.ip));
$.getJSON('https://ipgeolocation.abstractapi.com/v1/?api_key=<your_api_key>', function(data) {   console.log(JSON.stringify(data, null, 2)); }); 
  
==============================
2337 at  Tue Oct 12 2021 13:30:06 GMT+0100 (GMT+01:00)
==============================
