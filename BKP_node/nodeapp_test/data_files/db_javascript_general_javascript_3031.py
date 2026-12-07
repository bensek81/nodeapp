==============================
 jquery select by data attribute  
==============================
$(this).find(':selected').data('id');
/* html */ <a data-id="123">link</a>  /* js */ $(this).attr("data-id") // returns string "123"  $(this).data("id") // returns number 123 (jQuery >= 1.4.3 only)
$('div[data-key=value]');
$('[data-attribute="value"]');
$("ul").find(`[data-slide='${current}']`)
$('.slide-link[data-slide="0"]').addClass('active'); 
  
==============================
3031 at  Tue Oct 12 2021 13:31:17 GMT+0100 (GMT+01:00)
==============================
