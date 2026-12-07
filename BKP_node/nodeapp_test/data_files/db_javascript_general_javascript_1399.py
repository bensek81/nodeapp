==============================
 get params js  
==============================
// www.example.com/users?token=12345  let params = (new URL(document.location)).searchParams; let token = params.get("token"); // 12345
let params = {}; window.location.search.slice(1).split('&').forEach(elm => {   if (elm === '') return;   let spl = elm.split('=');   const d = decodeURIComponent;   params[d(spl[0])] = (spl.length >= 2 ? d(spl[1]) : true); });  // https://example.com/?foo=bar&best food=Döner params['foo'] // bar params['best food'] // D&ouml;ner
  
==============================
1399 at  Tue Oct 12 2021 13:28:30 GMT+0100 (GMT+01:00)
==============================
