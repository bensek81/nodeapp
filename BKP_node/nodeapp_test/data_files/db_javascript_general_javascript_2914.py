==============================
 jquery get data attribute value  
==============================
/* html */ <a data-id="123">link</a>  /* js */ $(this).attr("data-id") // returns string "123"  $(this).data("id") // returns number 123 (jQuery >= 1.4.3 only)
$('div[data-key=value]');
$('[data-attribute="value"]');
const dataId = $('#elementId').attr("data-id");
//<div id="myElementID" data-myvalue="37"></div> var a = $('#myElementID').data('myvalue'); //get myvalue $('#myElementID').data('myvalue',38); //set myvalue
/* html */ <a data-number="123">link</a>  /* js */ $(this).attr("data-number") // returns string "123"  $(this).data("number") // returns number 123 (jQuery >= 1.4.3 only)
  
==============================
2914 at  Tue Oct 12 2021 13:31:04 GMT+0100 (GMT+01:00)
==============================
