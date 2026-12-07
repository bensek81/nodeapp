==============================
 fetch in js  
==============================
//Obj of data to send in future like a dummyDb const data = { username: 'example' };  //POST request with body equal on data in JSON format fetch('https://example.com/profile', {   method: 'POST',   headers: {     'Content-Type': 'application/json',   },   body: JSON.stringify(data), }) .then((response) => response.json()) //Then with the data from the response in JSON... .then((data) => {   console.log('Success:', data); }) //Then with the error genereted... .catch((error) => {   console.error('Error:', error); });  //																		Yeah
// There were no quick access to mode and credentials to other fetch answers. // Data you'll be sending const data = { funny: "Absolutely not", educational: "yas" }  fetch('https://example.com/api/', {   method: 'POST', // The method   mode: 'no-cors', // It can be no-cors, cors, same-origin   credentials: 'same-origin', // It can be include, same-origin, omit   headers: {     'Content-Type': 'application/json', // Your headers   },   body: JSON.stringify(data), }).then(returnedData => {   // Do whatever with returnedData }).catch(err => {   // In case it errors. })
fetch('https://example.com/profile', {   method: 'POST',   headers: { 'Content-Type': 'application/json' },   body: JSON.stringify({   	'foo': 'bar'   }), })   .then((res) => res.json())   .then((data) => {     // Do some stuff ...   })   .catch((err) => console.log(err));
const fetch = require('node-fetch');	//npm install node-fetch  fetch('https://httpbin.org/post', {   method: 'POST',   body: 'a=1' })   .then(res => res.json())   .then(json => { 	// Do something...   })   .catch(err => console.log(err));
fetch('http://example.com/songs') 	.then(response => response.json()) 	.then(data => console.log(data)) 	.catch(err => console.error(err));
//Obj of data to send in future like a dummyDb const data = { username: 'example' };  //POST request with body equal on data in JSON format fetch('https://example.com/profile', {   method: 'POST',   headers: {     'Content-Type': 'application/json',   },   body: JSON.stringify(data), }) .then((response) => response.json()) //Then with the data from the response in JSON... .then((data) => {   console.log('Success:', data); }) //Then with the error genereted... .catch((error) => {   console.error('Error:', error); });  //
  
==============================
1183 at  Tue Oct 12 2021 13:28:08 GMT+0100 (GMT+01:00)
==============================
