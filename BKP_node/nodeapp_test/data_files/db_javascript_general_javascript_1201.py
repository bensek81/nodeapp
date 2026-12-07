==============================
 find array object value is already in use  
==============================
function add(name) {     var id = arr.length + 1;                     if (arr.filter(item=> item.username == name).length == 0){             arr.push({ id: id, username: name });         } } 
  
==============================
1201 at  Tue Oct 12 2021 13:28:10 GMT+0100 (GMT+01:00)
==============================
