==============================
 javascript redirect to file  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
window.location.href = '/path'; //relative to domain
window.location.href = '../'; //one level up // or window.location.href = '/path'; //relative to domain
//To get just the relative path of a window location.  const RELATIVE_PATH = window.location.pathname; 
  
==============================
2535 at  Tue Oct 12 2021 13:30:26 GMT+0100 (GMT+01:00)
==============================
