==============================
 change image src jquery  
==============================
//change image src with jquery  $("#myImageID").attr("src","images/my_other_image.png");    //change image src plain javascript  document.getElementById('myImageID').src="images/my_other_image.png";  
$(document).ready(function () {     $('img').click(function(){         $(this).attr('src','images/download.jpeg')       }) })
$("#my_image").attr("src","second.jpg");
<img id="my_image" src="first.jpg"/> <script> //Then you can change the src of your image with jQuery like this: $("#my_image").attr("src","second.jpg"); </script>
$("#my_image").attr("src","second.jpg"); 
//img is the attribute tag you can use #id if you want  $("img").click(function () {                     // Change src attribute of image                     $(this).attr("src", "images/card-front.jpg");                 });
  
==============================
635 at  Tue Oct 12 2021 13:27:07 GMT+0100 (GMT+01:00)
==============================
