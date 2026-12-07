==============================
 connecting to mongoDB using mongoose  
==============================
import mongoose from 'mongoose'  export const connectDb = async () => {   try {     await mongoose.connect('mongodb://localhost:27017/test', {       useNewUrlParser: true,       useUnifiedTopology: true,       useCreateIndex: true,     })   } catch (error) {     console.log(error.message)   } }
//Import the mongoose module var mongoose = require('mongoose');  //Set up default mongoose connection var mongoDB = 'mongodb://127.0.0.1/my_database'; mongoose.connect(mongoDB, {useNewUrlParser: true, useUnifiedTopology: true});  //Get the default connection var db = mongoose.connection;  //Bind connection to error event (to get notification of connection errors) db.on('error', console.error.bind(console, 'MongoDB connection error:'));
mongoose.connect('mongodb://localhost:27017/test', {   useMongoClient: true,   connectTimeoutMS: 1000 })
const mongoose = require('mongoose'); mongoose.connect('mongodb://localhost:27017/test', {useNewUrlParser: true, useUnifiedTopology: true});  const Cat = mongoose.model('Cat', { name: String });  const kitty = new Cat({ name: 'Zildjian' }); kitty.save().then(() => console.log('meow'));
  
==============================
792 at  Tue Oct 12 2021 13:27:23 GMT+0100 (GMT+01:00)
==============================
