==============================
 DeprecationWarning: current URL string parser is deprecated, and will be removed in a future version. To use the new parser, pass option { useNewUrlParser: true } to MongoClient.connect.  
==============================
mongoose.connect("mongodb://localhost:27017/YourDB", { useNewUrlParser: true }); 
mongoose.connect("mongodb://localhost:27017/YourDB", { useNewUrlParser: true });
mongoose   .connect(DB, {     useNewUrlParser: true,     useCreateIndex: true,     useUnifiedTopology: true,     useFindAndModify: false,   })
MongoClient.connect("mongodb://localhost:27017/YourDB", { useNewUrlParser: true })
const mongoose = require('mongoose');  mongoose   .connect(connection_string, {     useNewUrlParser: true,     useUnifiedTopology: true,     useCreateIndex: true,     useFindAndModify: false,   })   .then((con) => {     console.log("connected to db");   }); 
  
==============================
72 at  Tue Oct 12 2021 13:26:07 GMT+0100 (GMT+01:00)
==============================
