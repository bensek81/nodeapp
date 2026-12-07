==============================
 fetch with bearer token  
==============================
fetch('URL_GOES_HERE', {     method: 'post',     headers: new Headers({      'Authorization': 'Basic '+btoa('username:password'),       'Content-Type': 'application/x-www-form-urlencoded'    }),     body: 'A=1&B=2'  }); 
  
==============================
1187 at  Tue Oct 12 2021 13:28:08 GMT+0100 (GMT+01:00)
==============================
