==============================
express  app.js express template  
==============================
const express = require("express")
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.urlencoded({
    extended: true
}));


app.get("/", (req, res) => {
    res.send("Hello");
})

app.listen(3000, ()=> {
    console.log("Server started on port 3000");
})  
==============================
24 at  Fri Oct 22 2021 12:15:55 GMT+0100 (GMT+01:00)
==============================
