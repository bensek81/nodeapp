==============================
 javascript open new window and pass data  
==============================
// Store the return of the `open` command in a variable var newWindow = window.open('http://www.mydomain.com');  // Access it using its variable newWindow.my_childs_special_setting = "Hello World";  //In the child (popup) window, you could access a parent variable like this: window.opener.my_parents_special_setting
  
==============================
2489 at  Tue Oct 12 2021 13:30:22 GMT+0100 (GMT+01:00)
==============================
