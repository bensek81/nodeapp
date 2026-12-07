==============================
 mongoose nullable  
==============================
var userSchema = new mongoose.Schema({   name: {type: String, required: true},   preferences: {type : { preference1 : String, preference2 : String}, default : null} });
  
==============================
3601 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
