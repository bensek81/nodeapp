173

Thu Oct 14 2021 19:40:07 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  express in node js

/* ====== create node.js server with express.js framework ====== */
// dependencies
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("This is home page.");
});

app.post("/", (req, res) => {
    res.send("This is home page with post request.");
});

// PORT
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`);
});


// ======== Instructions ========
// save this as index.js
// you have to download and install node.js on your machine
// open terminal or command prompt
// type node index.js
// find your server at http://localhost:3000//to run : node filename.js
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => res.send('Hello World!'))

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))

//visit localhost:3000
// assuming you have done 1) npm init 2) npm install expressconst express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Example app listening at http://localhost:${port}`)
})
$ npm install express--no - save
basic server

const express = require('express');
const app = express();
const PORT = 5000;


app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to the backend'
    })
})


app.listen(PORT, () => console.log(`Connected to ${PORT}`)

        $ npm init--y //add the package.json file

        $ npm install express--no - save

        const express = require('express')
        const app = express()

        //cors to fix cors origin, body-parser to fix the post value on the server
        const cors = require('cors');
        const bodyParser = require('body-parser'); app.use(cors()); app.use(bodyParser.json());

        const port = 3000

        app.get('/', (req, res) => {
            res.send('Hello World!')
        })

        router.get('/admin/:id?', (req, res) => {
                let id = req.params.id;
            }

            app.post('/admin', (req, res) => {
                const user = req.body.user;
                res.send('Hello World!', user)
            })

            app.listen(port, () => {
                console.log(`Example app listening at http://localhost:${port}`)
            })

