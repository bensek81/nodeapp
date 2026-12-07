==============================
 jquery get form data  
==============================
$('form').serializeArray() // gives  // 	[ {"name":"foo","value":"1"}, //  {"name":"bar","value":"xxx"}, //  {"name":"this","value":"hi"} ]   // or   $('form').serialize() // gives : "foo=1&bar=xxx&this=hi"
         $(document).ready(function(){                        $("#buttonSet").click(function () {                  $("#txtBox").val("Amit");                  $("input:radio").val(["male"]);                  $("#buttonGet").removeAttr('disabled');             });              $("#buttonGet").click(function () {                 $("#result").html(                     $("#txtBox").val() + "<br/>" +                     $("input:radio[name=rd]:checked").val()                 );             });          });
$(function(){   $('form').on('submit', function(e){     e.preventDefault();     $(this).serializeObject().done(function(o){       if(window.console) console.log(o);       var j = JSON.stringify(o);       alert(j);       //window.open("data:image/png;base64," + o.userfile.data);     });   }); });
var fd = new FormData();     fd.append( 'file', input.files[0] );  $.ajax({   url: 'http://example.com/script.php',   data: fd,   processData: false,   contentType: false,   type: 'POST',   success: function(data){     alert(data);   } });
<html>     <form id="myForm">         <input type="text" name="email" value="user@example.com">     </form>     <p id='text'></p>      <script>         window.setInterval(()=>{             var myForm = document.getElementById('myForm');             var text = document.getElementById('text');              text.innerText = myForm.elements['email'].value;         }, 1);     </script> </html>
  
==============================
2921 at  Tue Oct 12 2021 13:31:05 GMT+0100 (GMT+01:00)
==============================
