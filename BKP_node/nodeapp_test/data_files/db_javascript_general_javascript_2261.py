==============================
 javascript fetch headers  
==============================
fetch('https://example.com/profile', {   method: 'POST', // or 'PUT'   headers: {     'Content-Type': 'application/json',   },   body: JSON.stringify(data), }) .then(response => response.json()) .then(data => {   console.log('Success:', data); }) .catch((error) => {   console.error('Error:', error); });
//Obj of data to send in future like a dummyDb const data = { username: 'example' };  //POST request with body equal on data in JSON format fetch('https://example.com/profile', {   method: 'POST',   headers: {     'Content-Type': 'application/json',   },   body: JSON.stringify(data), }) .then((response) => response.json()) //Then with the data from the response in JSON... .then((data) => {   console.log('Success:', data); }) //Then with the error genereted... .catch((error) => {   console.error('Error:', error); });  //																		Yeah
// There were no quick access to mode and credentials to other fetch answers. // Data you'll be sending const data = { funny: "Absolutely not", educational: "yas" }  fetch('https://example.com/api/', {   method: 'POST', // The method   mode: 'no-cors', // It can be no-cors, cors, same-origin   credentials: 'same-origin', // It can be include, same-origin, omit   headers: {     'Content-Type': 'application/json', // Your headers   },   body: JSON.stringify(data), }).then(returnedData => {   // Do whatever with returnedData }).catch(err => {   // In case it errors. })
fetch('http://example.com/movies.json')   .then((response) => {     return response.json();   })   .then((myJson) => {     console.log(myJson);   });
fetch('http://example.com/movies.json')   .then((response) => {     return response.json();   })   .then((data) => {     console.log(data);   }); 
var formData = new FormData(); var fileField = document.querySelector("input[type='file']");  formData.append('username', 'abc123'); formData.append('avatar', fileField.files[0]);  fetch('https://example.com/profile/avatar', {   method: 'PUT',   body: formData }) .then(response => response.json()) .catch(error => console.error('Error:', error)) .then(response => console.log('Success:', response));
  
==============================
2261 at  Tue Oct 12 2021 13:29:57 GMT+0100 (GMT+01:00)
==============================
