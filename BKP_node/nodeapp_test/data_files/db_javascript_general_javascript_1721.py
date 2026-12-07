==============================
 how to hash password in node js  
==============================
npm i bcrypt  const bcrypt = require('bcrypt'); async function hashIt(password){   const salt = await bcrypt.genSalt(6);   const hashed = await bcrypt.hash(password, salt); } hashIt(password); // compare the password user entered with hashed pass. async function compareIt(password){   const validPassword = await bcrypt.compare(password, hashedPassword); } compareIt(password);
  
==============================
1721 at  Tue Oct 12 2021 13:29:02 GMT+0100 (GMT+01:00)
==============================
