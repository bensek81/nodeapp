==============================
 chrome extension get current tab url  
==============================
chrome.tabs.query({currentWindow: true, active: true}, function(tabs){     console.log(tabs[0].url); }); 
  
==============================
722 at  Tue Oct 12 2021 13:27:16 GMT+0100 (GMT+01:00)
==============================
