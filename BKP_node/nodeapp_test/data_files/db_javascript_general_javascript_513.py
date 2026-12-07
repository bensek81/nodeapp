==============================
 async fetch api call  
==============================
async function getUserAsync(name) {   try{     let response = await fetch(`https://api.github.com/users/${name}`);     return await response.json();   }catch(err){     console.error(err);     // Handle errors here   } }
  
==============================
513 at  Tue Oct 12 2021 13:26:54 GMT+0100 (GMT+01:00)
==============================
