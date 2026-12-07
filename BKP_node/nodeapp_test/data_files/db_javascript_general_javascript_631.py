==============================
 change header background color on scroll css  
==============================
/*      .active { background-color: #fff} */ $(function() {     $(window).on("scroll", function() {         if($(window).scrollTop() > 50) {             $(".header").addClass("active");         } else {            $(".header").removeClass("active");         }     }); });
  
==============================
631 at  Tue Oct 12 2021 13:27:07 GMT+0100 (GMT+01:00)
==============================
