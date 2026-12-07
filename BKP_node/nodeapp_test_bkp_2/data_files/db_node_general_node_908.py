==============================
 frameworks  nodejs  rest api with mongodb and nodejs  
==============================
//using mongoose
npm i mongoose

const mongoose = require("mongoose");

mongoose
  .connect(
    "your mongodb URI",
    {
      useNewUrlParser: true,
      useCreateIndex: true,
      useFindAndModify: false,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("mongodb connected"))
  .catch((err) => {
    console.err(err.message);
    process.exit(1);
  });npm install express --save  
==============================
908 at  Thu Oct 14 2021 20:42:07 GMT+0100 (GMT+01:00)
==============================
