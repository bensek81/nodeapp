==============================
 jquery get element max height  
==============================
var maxHeight = Math.max.apply(null, $("div.panel").map(function () {     return $(this).height(); }).get());  //or var heights = $("div.panel").map(function ()     {         return $(this).height();     }).get();  maxHeight = Math.max.apply(null, heights); 
  
==============================
2919 at  Tue Oct 12 2021 13:31:05 GMT+0100 (GMT+01:00)
==============================
