==============================
 java script converting text to slug  
==============================
function convertToSlug(Text) {     return Text         .toLowerCase()         .replace(/ /g,'-')         .replace(/[^\w-]+/g,'')         ; }
  
==============================
2030 at  Tue Oct 12 2021 13:29:34 GMT+0100 (GMT+01:00)
==============================
