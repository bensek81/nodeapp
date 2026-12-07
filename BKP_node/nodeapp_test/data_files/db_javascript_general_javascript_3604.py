==============================
 mongoose unique field  
==============================
var SimSchema = new Schema({     msisdn     : { type : String , unique : true, required : true, dropDups: true },     imsi       : { type : String , unique : true, required : true, dropDups: true },     status     : { type : Boolean, default: true},     signal     : { type : Number },     probe_name : { type:  String , required : true } }); 
emailVerificationTokenSchema.post('save', function(error, doc, next) {   if (error.name === 'MongoError' && error.code === 11000) {     next(new Error('email must be unique'));   } else {     next(error);   } }); 
  
==============================
3604 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
