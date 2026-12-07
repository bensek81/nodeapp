==============================
 Setting object properties in C# from Javascript code  
==============================
(async function foo () {   const api = chrome.webview.hostObjects.api   await api.setHostProperty('Username', 'whoever');   const user = await api.Username   alert (user) })();
  
==============================
255 at  Tue Oct 12 2021 13:26:26 GMT+0100 (GMT+01:00)
==============================
