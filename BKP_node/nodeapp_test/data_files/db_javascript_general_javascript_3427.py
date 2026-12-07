==============================
 json post fetch  
==============================
(async () => {   const rawResponse = await fetch('https://httpbin.org/post', {     method: 'POST',     headers: {       'Accept': 'application/json',       'Content-Type': 'application/json'     },     body: JSON.stringify({a: 1, b: 'Textual content'})   });   const content = await rawResponse.json();    console.log(content); })();
fetch('https://jsonplaceholder.typicode.com/posts', {   method: 'POST',   headers: {     'Content-Type': 'application/json',   },    body: JSON.stringify({      // your expected POST request payload goes here       title: "My post title",       body: "My post content."       }) })   .then(res => res.json())   .then(data => {    // enter you logic when the fetch is successful     console.log(data)   })   .catch(error => {   // enter your logic for when there is an error (ex. error toast)    console.log(error)   })   
fetch('https://example.com/profile', {   method: 'POST',   headers: { 'Content-Type': 'application/json' },   body: JSON.stringify({   	'foo': 'bar'   }), })   .then((res) => res.json())   .then((data) => {     // Do some stuff ...   })   .catch((err) => console.log(err));
  
==============================
3427 at  Tue Oct 12 2021 13:31:56 GMT+0100 (GMT+01:00)
==============================
