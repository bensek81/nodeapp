==============================
 frameworks  nodejs  nodemon script nodejs  
==============================
# Install nodemon
npm install nodemon

# Install nodemon globally on your machine
npm install -g nodemon

# Install nodemon on your project as dev-dependency
npm install nodemon --save-dev  "scripts": {
      "start": "node ./bin/www",
      "devstart": "nodemon ./bin/www",
      "serverstart": "DEBUG=express-locallibrary-tutorial:* npm run devstart"
    },  
==============================
839 at  Thu Oct 14 2021 20:41:59 GMT+0100 (GMT+01:00)
==============================
