==============================
 save data in local storage reactjs returns [object, object]  
==============================
Local Storage is key-value storage where key is string and value is string also.  You must stringify your data, you can do this  localStorage.setItem('user', JSON.stringify(user));   And get it like  const user = JSON.parse(localStorage.getItem('user')); 
  
==============================
4301 at  Tue Oct 12 2021 13:33:26 GMT+0100 (GMT+01:00)
==============================
