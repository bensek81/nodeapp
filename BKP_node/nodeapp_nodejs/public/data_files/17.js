17

Thu Oct 14 2021 19:39:43 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  Access to XMLHttpRequest has been blocked by CORS policy node js

/*
npm i cors
or
 yarn add cors
then in your node app
*/
const cors = require('cors');
const corsOptions = {
    origin: 'http://localhost:3000',
    credentials: true, //access-control-allow-credentials:true
    optionSuccessStatus: 200
}
app.use(cors(corsOptions));

