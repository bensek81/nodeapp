==============================
 ajax exmaple\  
==============================
$.ajax({     url:'your url',     type: 'POST',  // http method     data: { myData: 'This is my data.' },  // data to submit     success: function (data, status, xhr) { // after success your get data         $('p').append('status: ' + status + ', data: ' + data);     },     error: function (jqXhr, textStatus, errorMessage) { // if any error come then              $('p').append('Error' + errorMessage);     } });
var id = empid;  $.ajax({     type: "POST",     url: "../Webservices/EmployeeService.asmx/GetEmployeeOrders",     data: "{empid: " + empid + "}",     contentType: "application/json; charset=utf-8",     dataType: "json",     success: function(result){         alert(result.d);         console.log(result);     } }); 
  
==============================
394 at  Tue Oct 12 2021 13:26:42 GMT+0100 (GMT+01:00)
==============================
