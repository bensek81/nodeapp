==============================
express  express req get json  
==============================
const express = require('express');
const app = express();

app.use(express.json());

app.post('*', (req, res) => {
  req.body;	// The json object sent to the server
});
const port = 3000;
app.listen(port, () => console.log(`Listening on port ${port}.`));
  
==============================
141 at  Fri Oct 22 2021 12:16:08 GMT+0100 (GMT+01:00)
==============================
