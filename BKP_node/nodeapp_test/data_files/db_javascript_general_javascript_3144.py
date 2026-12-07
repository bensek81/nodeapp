==============================
 js clean nested undefined props  
==============================
const removeEmpty = (obj) => {   let newObj = {};   Object.keys(obj).forEach((key) => {     if (obj[key] === Object(obj[key])) newObj[key] = removeEmpty(obj[key]);     else if (obj[key] !== undefined) newObj[key] = obj[key];   });   return newObj; };
  
==============================
3144 at  Tue Oct 12 2021 13:31:28 GMT+0100 (GMT+01:00)
==============================
