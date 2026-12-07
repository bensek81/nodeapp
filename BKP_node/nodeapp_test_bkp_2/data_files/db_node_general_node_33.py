==============================
 frameworks  nodejs  MongooseError: Operation `users.insertOne()` buffering timed out after 10000ms node js  
==============================
npm i -E config@3.3.1
or

yarn add -E config@3.3.1mongoose 
 .connect(process.env.MONGO_PROD_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        useCreateIndex: true,   })   
 .then(() => console.log("Database connected!"))
 .catch(err => console.log(err));
  
==============================
33 at  Thu Oct 14 2021 20:39:46 GMT+0100 (GMT+01:00)
==============================
