152

Thu Oct 14 2021 19:40:03 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  dotenv not loading process.env in node

Rename your file to just.env, removing any prefix
require it as early as possible in your application with the code snippet below
require('dotenv').config();

