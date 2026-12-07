==============================
 difference between e.preventdefault and e.stoppropagation and return false  
==============================
return false does 3 separate things when you call it:  event.preventDefault() //It stops the browsers default behaviour (like a href event on a link).  event.stopPropagation() //It prevents the event from propagating (or &ldquo;bubbling up&rdquo;) the DOM.  Stops callback execution and returns immediately when called.
  
==============================
962 at  Tue Oct 12 2021 13:27:42 GMT+0100 (GMT+01:00)
==============================
