==============================
 jquery scroll to top of div  
==============================
$("my-element").click(function () {   $("html, body").animate({     scrollTop: 0   }, 1000) })
window.scrollTo({top: 0, behavior: 'smooth'});
$('#DIV_ID').scrollTop(0);
window.scrollTo({top: 0, behavior: 'smooth'});  reference : https://stackoverflow.com/questions/15935318/smooth-scroll-to-top
$("#button").click(function() {     $([document.documentElement, document.body]).animate({         scrollTop: $("#elementtoScrollToID").offset().top     }, 2000); });
$("#home_div").animate({scrollTop: $(window).scrollTop(0)}, 500);
  
==============================
3027 at  Tue Oct 12 2021 13:31:16 GMT+0100 (GMT+01:00)
==============================
