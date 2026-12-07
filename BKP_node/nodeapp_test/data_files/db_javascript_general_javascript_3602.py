==============================
 mongoose timestamps  
==============================
const userSchema = mongoose.Schema({   email: String }, { timestamps: true });
const userSchema = mongoose.Schema(   {     email: String,   },   { timestamps: true } );
const mongoose = require('mongoose');  const UserSchema = new mongoose.Schema({     name: {         type: String,         required: true     } }, {     timestamps: true })  const User = mongoose.model('User', UserSchema);  module.exports = User;
const fruitSchema = new mongoose.Schema ({   name: {     type: String   },   rating: {     type: Number,     min: 1,     max: 10   },   review: String });
  
==============================
3602 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
