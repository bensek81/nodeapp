==============================
 axios send post to php  
==============================
var params = new URLSearchParams(); params.append('param1', 'value1'); params.append('param2', 'value2'); axios.post('/foo', params);  
<?php     $rp = json_decode(file_get_contents('php://input'), true); 
// JS axios.post(url, JSON.stringify({ name: "this.name", email: "this.psswrd" }))    // PHP $_POST = json_decode(array_keys($_POST)[0], true);
  
==============================
536 at  Tue Oct 12 2021 13:26:56 GMT+0100 (GMT+01:00)
==============================
