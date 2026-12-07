==============================
 jquery submit form ajax  
==============================
// jQuery ajax form submit example, runs when form is submitted  $("#myFormID").submit(function(e) {      e.preventDefault(); // prevent actual form submit      var form = $(this);      var url = form.attr('action'); //get submit url [replace url here if desired]      $.ajax({           type: "POST",           url: url,           data: form.serialize(), // serializes form input           success: function(data){               console.log(data);           }      });  });
$(function() {   $('form.my_form').submit(function(event) {     event.preventDefault(); // Prevent the form from submitting via the browser     var form = $(this);     $.ajax({       type: form.attr('method'),       url: form.attr('action'),       data: form.serialize()     }).done(function(data) {       // Optionally alert the user of success here...     }).fail(function(data) {       // Optionally alert the user of an error here...     });   }); }); 
<form id="contactForm1" action="/your_url" method="post">     <!-- Form input fields here (do not forget your name attributes). --> </form>  <script type="text/javascript">     var frm = $('#contactForm1');      frm.submit(function (e) {          e.preventDefault();          $.ajax({             type: frm.attr('method'),             url: frm.attr('action'),             data: frm.serialize(),             success: function (data) {                 console.log('Submission was successful.');                 console.log(data);             },             error: function (data) {                 console.log('An error occurred.');                 console.log(data);             },         });     }); </script> 
$.ajax({ 			    type: "POST", 			    url: "upload.php", 			    data: { name:name, mobile:mobile, address:address, city:city },		     			    dataType: "json", 			    success: function(result){ 			        			    } 			});
  
==============================
3065 at  Tue Oct 12 2021 13:31:20 GMT+0100 (GMT+01:00)
==============================
