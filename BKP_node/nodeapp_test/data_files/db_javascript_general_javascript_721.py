==============================
 chrome extension communication between popup and content script  
==============================
chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {     chrome.tabs.sendMessage(tabs[0].id, {type:"getText"}, function(response){         alert(response)         $("#text").text(response);     }); });
  
==============================
721 at  Tue Oct 12 2021 13:27:16 GMT+0100 (GMT+01:00)
==============================
