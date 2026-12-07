==============================
 js extract options from select  
==============================
// @florinrelea const selectElementId = 'example' const htmlOptionsCollections = document.getElementById(selectElementId).options const options = Array.from(htmlOptionsCollections).map(el=> el.textContent) console.log(options)
  
==============================
3191 at  Tue Oct 12 2021 13:31:32 GMT+0100 (GMT+01:00)
==============================
