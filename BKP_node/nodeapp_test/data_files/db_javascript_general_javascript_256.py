==============================
 Show one popover and hide other popovers  
==============================
$('.btn').popover();  $('.btn').on('click', function (e) {     $('.btn').not(this).popover('hide'); });
  
==============================
256 at  Tue Oct 12 2021 13:26:27 GMT+0100 (GMT+01:00)
==============================
