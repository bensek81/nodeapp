==============================
 jquery wait for target to load  
==============================
 //https://gist.github.com/chrisjhoughton/7890303  var waitForEl = function(selector, callback) {   if (jQuery(selector).length) {     callback();   } else {     setTimeout(function() {       waitForEl(selector, callback);     }, 100);   } };  waitForEl(selector, function() {   // work the magic });    
  
==============================
3090 at  Tue Oct 12 2021 13:31:22 GMT+0100 (GMT+01:00)
==============================
