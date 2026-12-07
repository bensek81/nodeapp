==============================
express  bodyparser express deprecated  
==============================
The package bodyParser is deprecated. You will get this warning with these lines of code:

app.use(bodyparser.json()); 
app.use(bodyParser.urlencoded({extended: true}));

If you are using Express 4.16+ you can now replace those lines with:

app.use(express.json()); 
app.use(express.urlencoded()); //Parse URL-encoded bodiesconst express = require('express');

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }))//body-parser package is depreciated, to parse express now you just need these
app.use(express.json()); //Used to parse JSON bodies
app.use(express.urlencoded()); //Parse URL-encoded bodiesIf you are using the latest express module use this:

app.use(express.json())
app.use(express.urlencoded({extended: true}))const app = express()
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));  
==============================
30 at  Fri Oct 22 2021 12:15:55 GMT+0100 (GMT+01:00)
==============================
