==============================
 jest mongoose multiple connections  
==============================
import mongoose from 'mongoose';  const opts = { useMongoClient: true }; // remove this option if you use mongoose 5 and above const conn = mongoose.createConnection(); // just create connection instance const User = conn.model('User', new mongoose.Schema({ name: String })); // define model conn.open(uri, opts); // open connection to database (NOT `connect` method!)
  
==============================
2771 at  Tue Oct 12 2021 13:30:50 GMT+0100 (GMT+01:00)
==============================
