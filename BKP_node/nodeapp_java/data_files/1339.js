1339

Mon Oct 04 2021 19:26:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery wait for target to load  ?

//https://gist.github.com/chrisjhoughton/7890303  var waitForEl = function(selector, callback) {   if (jQuery(selector).length) {     callback();   } else {     setTimeout(function() {       waitForEl(selector, callback);     }, 100);   } };  waitForEl(selector, function() {   // work the magic });

