==============================
 frameworks  nodejs  node fetch response body  
==============================
const fetch = require('node-fetch');	//npm install node-fetch

fetch('https://httpbin.org/post', {
  method: 'POST',
  body: 'a=1'
})
  .then(res => res.json())
  .then(json => {
	// Do something...
  })
  .catch(err => console.log(err)); fetch('https://api.github.com/users/github')    
   .then(res => res.json())    
   .then(json => console.log(json));  
==============================
451 at  Thu Oct 14 2021 20:40:50 GMT+0100 (GMT+01:00)
==============================
