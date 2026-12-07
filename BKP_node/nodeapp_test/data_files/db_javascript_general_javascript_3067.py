==============================
 jquery submit form via ajax  
==============================
// jQuery ajax form submit example, runs when form is submitted  $("#myFormID").submit(function(e) {      e.preventDefault(); // prevent actual form submit      var form = $(this);      var url = form.attr('action'); //get submit url [replace url here if desired]      $.ajax({           type: "POST",           url: url,           data: form.serialize(), // serializes form input           success: function(data){               console.log(data);           }      });  });
<form id="contactForm1" action="/your_url" method="post">     <!-- Form input fields here (do not forget your name attributes). --> </form>  <script type="text/javascript">     var frm = $('#contactForm1');      frm.submit(function (e) {          e.preventDefault();          $.ajax({             type: frm.attr('method'),             url: frm.attr('action'),             data: frm.serialize(),             success: function (data) {                 console.log('Submission was successful.');                 console.log(data);             },             error: function (data) {                 console.log('An error occurred.');                 console.log(data);             },         });     }); </script> 
  
==============================
3067 at  Tue Oct 12 2021 13:31:20 GMT+0100 (GMT+01:00)
==============================
