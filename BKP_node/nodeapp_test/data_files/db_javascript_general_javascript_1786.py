==============================
 how to push the get variables without page reloading in Jquery  
==============================
const url = new URL(window.location.href); url.searchParams.set('param1', 'val1'); url.searchParams.delete('param2'); window.history.replaceState(null, null, url); // or pushState 
  
==============================
1786 at  Tue Oct 12 2021 13:29:09 GMT+0100 (GMT+01:00)
==============================
