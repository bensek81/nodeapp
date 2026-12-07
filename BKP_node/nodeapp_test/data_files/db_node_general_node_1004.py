==============================
 frameworks  nodejs  zerossl not working for node js  
==============================
// Make sure to include the certificate bundle as well
const options = {
  key: fs.readFileSync("/dir/key.key"),
  cert: fs.readFileSync("/dir/crt.crt"),
  ca: fs.readFileSync("/dir/ca.ca"),
};  
==============================
1004 at  Thu Oct 14 2021 20:42:35 GMT+0100 (GMT+01:00)
==============================
