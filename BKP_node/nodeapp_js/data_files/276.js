276

Mon Oct 04 2021 19:24:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  change header background color on scroll css  ?

/*      .active { background-color: #fff} */
$(function() {
    $(window).on("scroll", function() {
        if ($(window).scrollTop() > 50) {
            $(".header").addClass("active");
        } else {
            $(".header").removeClass("active");
        }
    });
});

