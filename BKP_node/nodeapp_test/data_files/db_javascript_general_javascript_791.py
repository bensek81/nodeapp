==============================
 concurrently node react  
==============================
{     "scripts": {         "server": "node index.js",         "client": "npm start --prefix client",         "dev": "concurrently \"npm run server\" \"npm run client\""     } } 
npm i -D concurrently 
  
==============================
791 at  Tue Oct 12 2021 13:27:23 GMT+0100 (GMT+01:00)
==============================
