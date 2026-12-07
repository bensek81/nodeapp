==============================
 jquery visibility hidden show  
==============================
$(".Deposit").css('visibility', 'visible');
An even simpler way to do this is to use jQuery's toggleClass() method  CSS .newClass{visibility: hidden}  HTML <a href="#" class=trigger>Trigger Element </a> <div class="hidden_element">Some Content</div>  JS $(document).ready(function(){     $(".trigger").click(function(){         $(".hidden_element").toggleClass("newClass");     }); });
  
==============================
3086 at  Tue Oct 12 2021 13:31:22 GMT+0100 (GMT+01:00)
==============================
