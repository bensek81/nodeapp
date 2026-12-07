==============================
express  default express structure  
==============================
const express = require('express')
const cors = require('cors')
const bodyParser = require('body-parser')
require('dotenv').config()
const ObjectId = require("mongodb").ObjectId;

const app = express()
app.use(cors())
app.use(express.json())
const port = process.env.PORT || 5000;

app.get('/', (req, res)=>{
    res.send('welcome to backend')
})

app.listen(port, () => {
    console.log(`App listening at localhost:${port}`);
})  
==============================
40 at  Fri Oct 22 2021 12:15:57 GMT+0100 (GMT+01:00)
==============================
