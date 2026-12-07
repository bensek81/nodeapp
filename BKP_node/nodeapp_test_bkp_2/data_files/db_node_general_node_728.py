==============================
 frameworks  nodejs  nodejs dotenv path how to set  
==============================
require('dotenv').config();

console.log(process.env.MY_ENV_VAR);// when yours .env is in other place then default, you can set path to it

const path = require('path')
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') }); //use as many '../' as you need  
==============================
728 at  Thu Oct 14 2021 20:41:45 GMT+0100 (GMT+01:00)
==============================
