==============================
 async function fetchJson  
==============================
async function getUserAsync(name)  {   let response = await fetch(`https://api.github.com/users/${name}`);   let data = await response.json()   return data; }  getUserAsync('yourUsernameHere')   .then(data => console.log(data));  
  
==============================
514 at  Tue Oct 12 2021 13:26:54 GMT+0100 (GMT+01:00)
==============================
