==============================
 js preventdefault  
==============================
$("a").click(function(event){   event.preventDefault(); });
function(event) {   event.preventDefault(); }
event.preventDefault(); //or event.returnValue = false; //and its opposite(standard) :  event.returnValue = true;
 $('form').submit( function(ev){           ev.preventDefault();           //later you decide you want to submit          $(this).unbind('submit').submit()    });
event.preventDefault(); 
even.preventDefault
  
==============================
3305 at  Tue Oct 12 2021 13:31:43 GMT+0100 (GMT+01:00)
==============================
