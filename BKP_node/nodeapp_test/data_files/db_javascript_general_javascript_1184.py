==============================
 fetch json post  
==============================
(async () => {   const rawResponse = await fetch('https://httpbin.org/post', {     method: 'POST',     headers: {       'Accept': 'application/json',       'Content-Type': 'application/json'     },     body: JSON.stringify({a: 1, b: 'Textual content'})   });   const content = await rawResponse.json();    console.log(content); })();
//Obj of data to send in future like a dummyDb const data = { username: 'example' };  //POST request with body equal on data in JSON format fetch('https://example.com/profile', {   method: 'POST',   headers: {     'Content-Type': 'application/json',   },   body: JSON.stringify(data), }) .then((response) => response.json()) //Then with the data from the response in JSON... .then((data) => {   console.log('Success:', data); }) //Then with the error genereted... .catch((error) => {   console.error('Error:', error); });  //																		Yeah
fetch('https://example.com/profile', {   method: 'POST',   headers: { 'Content-Type': 'application/json' },   body: JSON.stringify({   	'foo': 'bar'   }), })   .then((res) => res.json())   .then((data) => {     // Do some stuff ...   })   .catch((err) => console.log(err));
fetch('http://example.com/movies.json')   .then((response) => {     return response.json();   })   .then((data) => {     console.log(data);   }); 
  
==============================
1184 at  Tue Oct 12 2021 13:28:08 GMT+0100 (GMT+01:00)
==============================
