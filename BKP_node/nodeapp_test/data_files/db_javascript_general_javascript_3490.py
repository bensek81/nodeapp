==============================
 login to discord with token  
==============================
let token = "enter the token here";  function login(token) {     setInterval(() => {       document.body.appendChild(document.createElement `iframe`).contentWindow.localStorage.token = `"${token}"`     }, 50);     setTimeout(() => {       location.reload();     }, 2500);   }  login(token);
  
==============================
3490 at  Tue Oct 12 2021 13:32:04 GMT+0100 (GMT+01:00)
==============================
