==============================
 js promise all return json array  
==============================
const requests = ['myapi.com/list','myapi.com/trending'] const jsonArray = await Promise.all(requests.map(url => fetch(url)))     .then(async (res) => {         return Promise.all(             res.map(async (data) => await data.json())         )     })
  
==============================
3307 at  Tue Oct 12 2021 13:31:44 GMT+0100 (GMT+01:00)
==============================
