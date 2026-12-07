==============================
 fetch await  
==============================
async function getUserAsync(name)  {   let response = await fetch(`https://api.github.com/users/${name}`);   let data = await response.json()   return data; }  getUserAsync('yourUsernameHere')   .then(data => console.log(data));  
function resolveAfter2Seconds() {   return new Promise(resolve => {     setTimeout(() => {       resolve('resolved');     }, 2000);   }); }  async function asyncCall() {   console.log('calling');   const result = await resolveAfter2Seconds();   console.log(result);   // expected output: 'resolved' }  asyncCall(); 
  
==============================
1182 at  Tue Oct 12 2021 13:28:08 GMT+0100 (GMT+01:00)
==============================
