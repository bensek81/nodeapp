==============================
 jquery on scroll down  
==============================
Check current scrollTop vs previous scrollTop  var lastScrollTop = 0; $(window).scroll(function(event){    var st = $(this).scrollTop();    if (st > lastScrollTop){        // downscroll code    } else {       // upscroll code    }    lastScrollTop = st; });
Syntax Trigger the scroll event for the selected elements: $(selector).scroll()  Attach a function to the scroll event: $(selector).scroll(function)
  
==============================
2982 at  Tue Oct 12 2021 13:31:11 GMT+0100 (GMT+01:00)
==============================
