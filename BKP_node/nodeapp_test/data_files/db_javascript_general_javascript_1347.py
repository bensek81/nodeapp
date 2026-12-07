==============================
 get data from fetch api into variable  
==============================
<script> function getFromAPI(url, callback){   var obj;   fetch(url)     .then(res => res.json())     .then(data => obj = data)     .then(() => callback(obj))  }  getFromAPI('https://jsonplaceholder.typicode.com/posts', getData);  function getData(arrOfObjs){   var results = "";   arrOfObjs.forEach( (x) => {     results += "<p> Id: " + x.id + "<ul>"     Object.keys(x).forEach( (p) => {         results += "<li>" + (p + ": " + x[p]) + "</li>";     });     results += "</ul> </p> <hr>"   })   results += "";   document.getElementById("myDiv").innerHTML = results; }  </script>
666565
1554 2097
  
==============================
1347 at  Tue Oct 12 2021 13:28:25 GMT+0100 (GMT+01:00)
==============================
