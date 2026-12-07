==============================
 send post request form javascript  
==============================
let data = {element: "barium"};  fetch("/post/data/here", {   method: "POST",    body: JSON.stringify(data) }).then(res => {   console.log("Request complete! response:", res); });   // If you are as lazy as me (or just prefer a shortcut/helper):  window.post = function(url, data) {   return fetch(url, {method: "POST", body: JSON.stringify(data)}); }  // ...  post("post/data/here", {element: "osmium"}); 
const postData = async ( url = '', data = {})=>{     console.log(data);       const response = await fetch(url, {       method: 'POST',        credentials: 'same-origin',       headers: {           'Content-Type': 'application/json',       },      // Body data type must match "Content-Type" header               body: JSON.stringify(data),      });        try {         const newData = await response.json();         console.log(newData);         return newData;       }catch(error) {       console.log("error", error);       }   } 
  
==============================
4352 at  Tue Oct 12 2021 13:33:31 GMT+0100 (GMT+01:00)
==============================
