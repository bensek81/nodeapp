182

Tue Oct 12 2021 12:26:19 GMT+0000 (temps universel coordonné)

 Javascript modify URL without reload

window.history.pushState('', 'New Page Title', '/new-url.php');
window.history.replaceState({}, '', '/dashboard');

