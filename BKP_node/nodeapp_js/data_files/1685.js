1685

Mon Oct 04 2021 19:27:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  onscroll add class jquery  ?

$(window).scroll(function() {
    var scroll = $(window).scrollTop();
    if (scroll >= 500) {
        $(".clearHeader").addClass("darkHeader");
    }
});

