==============================
 frameworks  nodejs  dotenv not loading process.env in node  
==============================
Rename your file to just .env, removing any prefix
require it as early as possible in your application with the code snippet below
require('dotenv').config();  
==============================
152 at  Thu Oct 14 2021 20:40:03 GMT+0100 (GMT+01:00)
==============================
