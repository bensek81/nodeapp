10

Thu Oct 14 2021 19:39:42 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  .env file make in nodejs

// server.jsconsole.log(`Your port is ${process.env.PORT}`); // undefinedconst dotenv = require('dotenv');dotenv.config();console.log(`Your port is ${process.env.PORT}`); // 8626

