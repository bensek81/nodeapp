==============================
 js simulate click  
==============================
document.getElementById('elementID').click(); 
function eventFire(el, etype){   if (el.fireEvent) {     el.fireEvent('on' + etype);   } else {     var evObj = document.createEvent('Events');     evObj.initEvent(etype, true, false);     el.dispatchEvent(evObj);   } }
eventFire(document.getElementById('mytest1'), 'click');
  
==============================
3365 at  Tue Oct 12 2021 13:31:50 GMT+0100 (GMT+01:00)
==============================
