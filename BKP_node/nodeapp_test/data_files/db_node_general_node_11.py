==============================
 frameworks  nodejs  .env file node js  
==============================
require('dotenv').config();

console.log(process.env.MY_ENV_VAR);// .env
your_args = your_secret

// your_file.js

require("dotenv").config();
const your_args = process.env.your_args;
// OR
const your_args = process.env["your_args"];
$ npm install dotenv

//--------------------

on file .env 
//--------------------
DB_HOST=localhost
DB_USER=root
DB_PASS=s1mpl3
DB_NAME=banco_de_dados
DB_PORT=3306
//--------------------

import the config from .env file 
//--------------------

require('dotenv').config()
module.exports = {
    username:process.env.DB_USER,
    password:process.env.DB_PASS,
    database:process.env.DB_NAME,
    host:process.env.DB_HOST,
    dialect:"mysql"
}
// P.S. You must install dotenv
// npm install dotenv
// yarn add dotenv
// pnpm add dotenv

// .env
your_args = your_secret

// your_file.js

require("dotenv").config();
const your_args = process.env.your_args;
// OR
const your_args = process.env["your_args"];
// server.jsconsole.log(`Your port is ${process.env.PORT}`); // undefinedconst dotenv = require('dotenv');dotenv.config();console.log(`Your port is ${process.env.PORT}`); // 8626  
==============================
11 at  Thu Oct 14 2021 20:39:42 GMT+0100 (GMT+01:00)
==============================
