==============================
 binary to ascii javascript  
==============================
const binaryAgent = str => str.replace(/\d+./g, char => String.fromCharCode(`0b${char}`));
  
==============================
547 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================
