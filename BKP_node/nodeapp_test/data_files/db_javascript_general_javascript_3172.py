==============================
 js detect screen size change  
==============================
window.onresize = function(){ console.log("resize"); }
@HostListener('window:resize', ['$event']) onResize(event) {   this.innerWidth = window.innerWidth; } 
$(window).resize(function() {   /* Do shit */   console.log('window was resized'); });
  
==============================
3172 at  Tue Oct 12 2021 13:31:30 GMT+0100 (GMT+01:00)
==============================
