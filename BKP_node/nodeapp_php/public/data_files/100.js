100

Tue Oct 12 2021 10:12:12 GMT+0000 (temps universel coordonné)

 Cross-site request forgery validation failed. Required param "state" missing from persistent data

//At the top of both scripts (Facebook and login_page.php) add the follow: if(!session_id()) {     session_start(); }

