==============================
 find particular object from array in js  
==============================
let arr = [     { name:"string 1", value:"this", other: "that" },     { name:"string 2", value:"this", other: "that" } ];  let obj = arr.find(o => o.name === 'string 1');  console.log(obj);
let arr = [     { name:"string 1", value:"this", other: "that" },     { name:"string 2", value:"this", other: "that" } ];  let obj = arr.find((o, i) => {     if (o.name === 'string 1') {         arr[i] = { name: 'new string', value: 'this', other: 'that' };         return true; // stop searching     } });  console.log(arr);
  
==============================
1212 at  Tue Oct 12 2021 13:28:11 GMT+0100 (GMT+01:00)
==============================
