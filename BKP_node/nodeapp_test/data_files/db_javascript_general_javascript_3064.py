==============================
 jquery submit form  
==============================
// jQuery ajax form submit example, runs when form is submitted  $("#myFormID").submit(function(e) {      e.preventDefault(); // prevent actual form submit      var form = $(this);      var url = form.attr('action'); //get submit url [replace url here if desired]      $.ajax({           type: "POST",           url: url,           data: form.serialize(), // serializes form input           success: function(data){               console.log(data);           }      });  });
// It is simply $('form').submit();  // However, you're most likely wanting to operate on the form data // So you will have to do something like the following... $('form').submit(function(e){ 	// Stop the form submitting   	e.preventDefault();   	// Do whatever it is you wish to do   	//...   	// Now submit it      // Don't use $(this).submit() FFS!   	// You'll never leave this function & smash the call stack! :D   	e.currentTarget.submit(); });
$('#button1').click(function(){    $('#formId').attr('action', 'page1'); });   $('#button2').click(function(){    $('#formId').attr('action', 'page2'); }); 
$(document).ready(function(){     $("#submitBtn").click(function(){                 $("#myForm").submit(); // Submit the form     }); });
 $("#myform").submit(function(e) {  })
<input type='button' value='Submit form' onClick='submitDetailsForm()' />  <script language="javascript" type="text/javascript">     function submitDetailsForm() {        $("#formId").submit();     } </script> 
  
==============================
3064 at  Tue Oct 12 2021 13:31:20 GMT+0100 (GMT+01:00)
==============================
