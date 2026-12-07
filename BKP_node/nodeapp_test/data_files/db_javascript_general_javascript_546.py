==============================
 best way to detect mobile device jquery  
==============================
$(function() {           let isMobile = window.matchMedia("only screen and (max-width: 760px)").matches;      if (isMobile) {         //Conditional script here     }  }); 
if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ) {  // some code.. }
  
==============================
546 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================
