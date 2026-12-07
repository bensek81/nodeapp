==============================
 jquery scroll to top  
==============================
$("my-element").click(function () {   $("html, body").animate({     scrollTop: 0   }, 1000) })
window.scroll({  top: 0,   left: 0,   behavior: 'smooth'  });
$('html, body').animate({   scrollTop: $("#grepperRocks").offset().top });
$('#DIV_ID').scrollTop(0);
window.scrollTo({top: 0, behavior: 'smooth'});  reference : https://stackoverflow.com/questions/15935318/smooth-scroll-to-top
$("a[href='#top']").click(function() {   $("html, body").animate({ scrollTop: 0 }, "slow");   return false; });
  
==============================
3026 at  Tue Oct 12 2021 13:31:16 GMT+0100 (GMT+01:00)
==============================
