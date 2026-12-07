==============================
 jquery ajax post example  
==============================
var formData = {name:"John", surname:"Doe", age:"31"}; //Array   $.ajax({     url : "https://example.com/rest/getData", // Url of backend (can be python, php, etc..)     type: "POST", // data type (can be get, post, put, delete)     data : formData, // data in json format   	async : false, // enable or disable async (optional, but suggested as false if you need to populate data afterwards)     success: function(response, textStatus, jqXHR) {     	console.log(response);     },     error: function (jqXHR, textStatus, errorThrown) { 		console.log(jqXHR);       	console.log(textStatus);       	console.log(errorThrown);     } });
<script type="text/javascript">     function send() {         var person = {             name: $("#id-name").val(),             address:$("#id-address").val(),             phone:$("#id-phone").val()         }          $('#target').html('sending..');          $.ajax({             url: '/test/PersonSubmit',             type: 'post',             dataType: 'json',             contentType: 'application/json',             success: function (data) {                 $('#target').html(data.msg);             },             data: JSON.stringify(person)         });     } </script>
$.ajax({    url: 'ajaxfile.php',    type: 'post',    data: {name:'yogesh',salary: 35000,email: 'yogesh@makitweb.com'},    success: function(response){     } });
$.ajax({   type: "POST",   url: url,   data: data,   success: success,   dataType: dataType }); 
$.ajax({   method: "POST",   url: "some.php",   data: { name: "John", location: "Boston" } })  
$.post('http://example.com/form.php', {category:'client', type:'premium'}, function(response){        alert("success");       $("#mypar").html(response.amount); });
  
==============================
2806 at  Tue Oct 12 2021 13:30:53 GMT+0100 (GMT+01:00)
==============================
