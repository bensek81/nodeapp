126

Tue Oct 12 2021 10:39:04 GMT+0000 (temps universel coordonné)

 MIME type ('text/html') is not executable

Odds are that the underlying reason
for this is that you are trying to make an Ajax request, have hit a cross origin error and have tried to fix it by telling jQuery that you are using JSONP.This only works
if the URL provides JSONP(which is a different subset of JavaScript), which this one doesn 't.  The same URL with the additional query string parameter callback=the_name_of_your_callback_function does return JavaScript though.

