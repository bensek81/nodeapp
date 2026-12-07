==============================
 jquery check if attribute exists  
==============================
var attr = $(this).attr('name');  // For some browsers, `attr` is undefined; for others, // `attr` is false.  Check for both. if (typeof attr !== typeof undefined && attr !== false) {     // ... }
if ( $('html').attr('lang') == 'fr-FR' ) {     // do this } else {     // do that }
                                     let result = element.hasAttribute(name); 
  
==============================
2833 at  Tue Oct 12 2021 13:30:56 GMT+0100 (GMT+01:00)
==============================
