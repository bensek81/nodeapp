==============================
 frameworks  nodejs  samesite cookie nodejs  
==============================
// Set a same-site cookie for first-party contexts
response.cookie('cookie1', 'value1', { sameSite: 'lax' });
// Set a cross-site cookie for third-party contexts
response.cookie('cookie2', 'value2', { sameSite: 'none', secure: true });response.setHeader('set-cookie', [
  'cookie1=value1; SameSite=Lax',
  'cookie2=value2; SameSite=None; Secure',
]);  
==============================
916 at  Thu Oct 14 2021 20:42:08 GMT+0100 (GMT+01:00)
==============================
