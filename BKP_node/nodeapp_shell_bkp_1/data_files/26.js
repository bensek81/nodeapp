26

Mon Oct 04 2021 19:23:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  Element in viewport or not ?  ?

function isElementInViewport(el) { // Special bonus for those using jQuery     if (typeof jQuery === "function" && el instanceof jQuery) {         el = el[0];     }      var rect = el.getBoundingClientRect();      return (         rect.top >= 0 &&         rect.left >= 0 &&         rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && /* or $(window).height() */         rect.right <= (window.innerWidth || document.documentElement.clientWidth) /* or $(window).width() */     ); }

