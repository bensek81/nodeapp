1902

Mon Oct 04 2021 19:28:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  scroll to top in javascript duration  ?

scrollToPageTopWithSlowAniemation() {
        var scrollToTop = window.setInterval(function() {
                    var pos = window.pageYOffset;
                    if (pos > 0) {
                        window.scrollTo(0, pos - 20); // how far to scroll on each step     } else {       window.clearInterval( scrollToPageTopWithSlowAniemation );     }   }, 16);//16 is the duration }  just copy and call this scrollToPageTopWithSlowAniemation();

