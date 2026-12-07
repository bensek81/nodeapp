==============================
 cannot find module dotenv  
==============================
There are so many repairs:  npm install dotenv npm install --dotenv-extended  This worked for me &darr;: npm install dotenv @latest  *****  And the file must require 'dotenv' like this  require('dotenv').config() console.log(process.env.YOURENVVARIABLE)
 $ npm install dotenv  //--------------------  on file .env  //-------------------- DB_HOST=localhost DB_USER=root DB_PASS=s1mpl3 DB_NAME=banco_de_dados DB_PORT=3306 //--------------------  import the config from .env file  //--------------------  require('dotenv').config() module.exports = {     username:process.env.DB_USER,     password:process.env.DB_PASS,     database:process.env.DB_NAME,     host:process.env.DB_HOST,     dialect:"mysql" } 
dotenv file use 
  
==============================
605 at  Tue Oct 12 2021 13:27:04 GMT+0100 (GMT+01:00)
==============================
