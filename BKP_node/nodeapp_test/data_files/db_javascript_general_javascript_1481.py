==============================
 graphql client side  
==============================
fetch('/graphql', {  method: 'POST',  headers: {    'Content-Type': 'application/json',    'Accept': 'application/json',  },  body: JSON.stringify({query: "{ hello }"})})  .then(r => r.json())  .then(data => console.log('data returned:', data));
  
==============================
1481 at  Tue Oct 12 2021 13:28:39 GMT+0100 (GMT+01:00)
==============================
