==============================
 jquery scroll when object appear on screen make animation  
==============================
$(window).on("scroll", function(){   if($(window).scrollTop() + $(window).height() - 100 >= $(".target").offset().top){     alert("On viewport");   } })
<script src="https://ajax.googleapis.com/ajax/libs/jquery/2.1.1/jquery.min.js"></script> <div class="target"> </div>
body{   padding-top: 150vh; }  .target{   background: red;   width: 100%;   height: 50px;   margin-bottom: 500px; }
  
==============================
3029 at  Tue Oct 12 2021 13:31:16 GMT+0100 (GMT+01:00)
==============================
