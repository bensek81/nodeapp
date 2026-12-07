==============================
 jquery add active class  
==============================
/*   CSS:   .active{     color: red;     font-weight: bold;   } */ /* Before Execution*/ <a href="google.com" class="my-link">Google</a> $(".my-link").click(function() {   $(this).addClass("active"); }) ______________________________________________ /* After Execution*/ <a href="google.com" class="my-link active">Google</a> 
  
==============================
2790 at  Tue Oct 12 2021 13:30:52 GMT+0100 (GMT+01:00)
==============================
