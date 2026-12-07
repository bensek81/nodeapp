==============================
 js check for url parameter  
==============================
const params = new URLSearchParams(window.location.search);  // Check if we have the param if (params.has("myParam")) {   console.log("Yep!  We have it.  Value is: " + params.get("myParam")); } else {   console.log("The param myParam is not present."); }
const queryString = window.location.search; const urlParams = new URLSearchParams(queryString); const code = urlParams.get('code')
  
==============================
3132 at  Tue Oct 12 2021 13:31:26 GMT+0100 (GMT+01:00)
==============================
