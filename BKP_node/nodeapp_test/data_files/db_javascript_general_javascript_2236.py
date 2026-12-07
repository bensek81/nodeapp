==============================
 javascript disable scrolling  
==============================
document.body.style.overflow = 'hidden';
function disableScrolling(){      var x=window.scrollX;      var y=window.scrollY;      window.onscroll=function(){window.scrollTo(x, y);};  }    function enableScrolling(){      window.onscroll=function(){};  }
function scrolldown() {   setTimeout(     function()     {       window.scrollTo(0,document.body.scrollHeight);       scrolldown();     }, 2000   ) }  scrolldown()
  
==============================
2236 at  Tue Oct 12 2021 13:29:54 GMT+0100 (GMT+01:00)
==============================
