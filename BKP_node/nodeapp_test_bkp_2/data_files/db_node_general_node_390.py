==============================
 frameworks  nodejs  mongoose connection nodejs  
==============================
const mongoose = require('mongoose');

const connectDB = async () => {
    mongoose
        .connect('mongodb://localhost:27017/playground', {
            useCreateIndex: true,
            useNewUrlParser: true,
            useUnifiedTopology: true,
            useFindAndModify: false
        })
        .then(() => console.log('Connected Successfully'))
        .catch((err) => console.error('Not Connected'));
}

module.exports = connectDB;mongoose.connect('mongodb://localhost:27017/test', {
  useMongoClient: true,
  connectTimeoutMS: 1000
})mongoose.connect('mongodb://username:password@host:port/database?options...', {useNewUrlParser: true});  
==============================
390 at  Thu Oct 14 2021 20:40:43 GMT+0100 (GMT+01:00)
==============================
