==============================
 jquery change image src  
==============================
//change image src with jquery  $("#myImageID").attr("src","images/my_other_image.png");    //change image src plain javascript  document.getElementById('myImageID').src="images/my_other_image.png";  
$(document).ready(function () {     $('img').click(function(){         $(this).attr('src','images/download.jpeg')       }) })
$("#my_image").attr("src","second.jpg");
// https://codepen.io/kman/pen/dXjpoX // Stockphotos JS  $(document).ready(function(){   var flag = 0;     $("button#changeSize").click(function(){     if(flag == 0) {       $("#dummyimage").attr("src","http://dummyimage.com/350x155/");       flag = 1;     }     else if(flag == 1) {       $("#dummyimage").attr("src","http://dummyimage.com/450x255/");       flag = 0;     }   }); });
<img id="my_image" src="first.jpg"/> <script> //Then you can change the src of your image with jQuery like this: $("#my_image").attr("src","second.jpg"); </script>
$("#my_image").attr("src","second.jpg"); 
  
==============================
2824 at  Tue Oct 12 2021 13:30:55 GMT+0100 (GMT+01:00)
==============================
