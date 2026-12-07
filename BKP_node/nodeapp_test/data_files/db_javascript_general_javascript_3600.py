==============================
 mongoose limit  
==============================
let response = await LogModel.find({}).limit(10).exec();
const foundResults = await MySchema.find().limit(3);
var query = Model.find({});  query.where('field', 5); query.limit(5); query.skip(100);  query.exec(function (err, docs) {   // called when the `query.complete` or `query.error` are called   // internally }); 
  
==============================
3600 at  Tue Oct 12 2021 13:32:17 GMT+0100 (GMT+01:00)
==============================
