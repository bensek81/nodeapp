==============================
 disable anchor tag jquery after click  
==============================
$('.btn').on('click', function(e) {     e.preventDefault();     $(this).off("click").attr('href', "javascript: void(0);");    //add .off() if you don't want to trigger any event associated with this link });
  
==============================
971 at  Tue Oct 12 2021 13:27:43 GMT+0100 (GMT+01:00)
==============================
