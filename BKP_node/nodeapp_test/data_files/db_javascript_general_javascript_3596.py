==============================
 mongoose connection nodejs  
==============================
const mongoose = require('mongoose');  const connectDB = async () => {     mongoose         .connect('mongodb://localhost:27017/playground', {             useCreateIndex: true,             useNewUrlParser: true,             useUnifiedTopology: true,             useFindAndModify: false         })         .then(() => console.log('Connected Successfully'))         .catch((err) => console.error('Not Connected')); }  module.exports = connectDB;
mongoose.connect('mongodb://localhost:27017/test', {   useMongoClient: true,   connectTimeoutMS: 1000 })
mongoose.connect('mongodb://username:password@host:port/database?options...', {useNewUrlParser: true});
  
==============================
3596 at  Tue Oct 12 2021 13:32:16 GMT+0100 (GMT+01:00)
==============================
