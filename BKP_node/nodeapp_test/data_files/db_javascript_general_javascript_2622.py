==============================
 javascript scroll to top  
==============================
//Instant scroll to top of page window.scrollTo(0, 0);
window.scroll({  top: 0,   left: 0,   behavior: 'smooth'  });
window.scrollTo(0, 0);
$("a[href='#top']").click(function() {   $("html, body").animate({ scrollTop: 0 }, "slow");   return false; });
	$("#scroll_icon").click(function() 	{ 		jQuery('html,body').animate({scrollTop:0},2000); 	})
const goToTop = () => window.scrollTo(0, 0);  goToTop(); 
  
==============================
2622 at  Tue Oct 12 2021 13:30:35 GMT+0100 (GMT+01:00)
==============================
