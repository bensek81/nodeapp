==============================
 jquery smooth scrool  
==============================
('a[href*="#"]').on('click', function (e) {   e.preventDefault()    $('html, body').animate(     {       scrollTop: $($(this).attr('href')).offset().top,     },     500,     'linear'   ) })
  
==============================
3060 at  Tue Oct 12 2021 13:31:19 GMT+0100 (GMT+01:00)
==============================
