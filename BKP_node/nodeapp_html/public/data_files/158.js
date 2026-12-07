158

Tue Oct 12 2021 10:39:08 GMT+0000 (temps universel coordonné)

 This request has been blocked; the content must be served over HTTPS.

< meta http - equiv = "Content-Security-Policy"
content = "upgrade-insecure-requests" >
    Add below code to your index.php file
for on the https
if ((!empty($_SERVER['HTTP_X_FORWARDED_HOST'])) || (!empty($_SERVER['HTTP_X_FORWARDED_FOR']))) {
    $_SERVER['HTTP_HOST'] = $_SERVER['HTTP_X_FORWARDED_HOST'];
    $_SERVER['HTTPS'] = 'on';
} <
meta http - equiv = "Content-Security-Policy"
content = "upgrade-insecure-requests" >

