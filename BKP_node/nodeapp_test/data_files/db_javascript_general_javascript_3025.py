==============================
 jquery scroll to specific div  
==============================
/* HTML LAYOUT */ <div class="my-div" id="login-section"></div> /* JQUERY Code*/ $(".my-menu-link").click(function () {   $("html, body").animate({     scrollTop: $("#" + $(this).attr("id")).offset().top   }, 500) /* 500 milliseconds*/   /*     Hint:     $("#" + $(this).attr("id")) => #login-section     so that html will scroll to #login-section which is our specific div   */ })
  
==============================
3025 at  Tue Oct 12 2021 13:31:16 GMT+0100 (GMT+01:00)
==============================
