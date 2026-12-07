==============================
 post jquery  
==============================
var formData = {name:"John", surname:"Doe", age:"31"}; //Array   $.ajax({     url : "https://example.com/rest/getData", // Url of backend (can be python, php, etc..)     type: "POST", // data type (can be get, post, put, delete)     data : formData, // data in json format   	async : false, // enable or disable async (optional, but suggested as false if you need to populate data afterwards)     success: function(response, textStatus, jqXHR) {     	console.log(response);     },     error: function (jqXHR, textStatus, errorThrown) { 		console.log(jqXHR);       	console.log(textStatus);       	console.log(errorThrown);     } });
<script type="text/javascript">     function send() {         var person = {             name: $("#id-name").val(),             address:$("#id-address").val(),             phone:$("#id-phone").val()         }          $('#target').html('sending..');          $.ajax({             url: '/test/PersonSubmit',             type: 'post',             dataType: 'json',             contentType: 'application/json',             success: function (data) {                 $('#target').html(data.msg);             },             data: JSON.stringify(person)         });     } </script>
$.post( "test.php", { name: "John", time: "2pm" })   .done(function( data ) {     alert( "Data Loaded: " + data );   }); 
$.ajax({   type: "POST",   url: url,   data: data,   success: success,   dataType: dataType }); 
$(function(){     $('#myForm').on('submit', function(e){       e.preventDefault();       $.post('http://www.somewhere.com/path/to/post',           $('#myForm').serialize(),           function(data, status, xhr){            // do something here with response;          });     }); }); 
$.post( "ajax/test.html", function( data ) {   $( ".result" ).html( data ); }); 
  
==============================
3869 at  Tue Oct 12 2021 13:32:43 GMT+0100 (GMT+01:00)
==============================
