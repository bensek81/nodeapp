==============================
 inject javascript to webpage  
==============================
$.ajax({     url: `chrome-extension://${chrome.runtime.id}/index.html`,     success: function(data){          //Simple note: the injected id is there so if you wanted to remove the injection you could do that :D         document.getElementsByTagName('body').innerHTML += "<script id='injected'>" + data + "</script>";     },     error: function(err){         alert(err);     } });
  
==============================
1948 at  Tue Oct 12 2021 13:29:25 GMT+0100 (GMT+01:00)
==============================
