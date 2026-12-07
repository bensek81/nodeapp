==============================
 js http script  
==============================
const Http = new XMLHttpRequest(); const url='https://jsonplaceholder.typicode.com/posts'; Http.open("GET", url); Http.send();  Http.onreadystatechange = (e) => {   console.log(Http.responseText) }
  
==============================
3248 at  Tue Oct 12 2021 13:31:38 GMT+0100 (GMT+01:00)
==============================
