==============================
 refresh div jquery  
==============================
$('#myElement').click(function() {      location.reload();  });
location.reload();
$("#mydiv").load(location.href + " #mydiv");  //this is actualy not so nice but it does the job.  
$('#something').click(function() {     location.reload(); });
$(document).ready(function(){         $(function(){         $('#ideal_form').submit(function(e){                 e.preventDefault();                 var form = $(this);                 var post_url = form.attr('action');                 var post_data = form.serialize();                 $('#loader3', form).html('<img src="../../images/ajax-loader.gif" />       Please wait...');                 $.ajax({                     type: 'POST',                     url: post_url,                      data: post_data,                     success: function(msg) {                         $(form).fadeOut(800, function(){                             form.html(msg).fadeIn().delay(2000);                          });                     }                 });             });         });          });
(function($) {     $(document).ready(function()     {         $.ajaxSetup(         {             cache: false,             beforeSend: function() {                 $('#content').hide();                 $('#loading').show();             },             complete: function() {                 $('#loading').hide();                 $('#content').show();             },             success: function() {                 $('#loading').hide();                 $('#content').show();             }         });         var $container = $("#content");         $container.load("rss-feed-data.php");         var refreshId = setInterval(function()         {             $container.load('rss-feed-data.php');         }, 9000);     }); })(jQuery);
  
==============================
4154 at  Tue Oct 12 2021 13:33:12 GMT+0100 (GMT+01:00)
==============================
