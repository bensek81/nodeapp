==============================
 replace backward slash in javascript  
==============================
const data = { "\\id\\": "\\23232\\", "\\pass\\": "\\1434\\" }; console.log(data); const b = JSON.stringify(data); str = b.replace(/\\/g, ''); console.log(str);
  
==============================
4262 at  Tue Oct 12 2021 13:33:22 GMT+0100 (GMT+01:00)
==============================
