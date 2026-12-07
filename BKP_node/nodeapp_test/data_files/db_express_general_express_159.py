==============================
express  express unique validator for the owner  
==============================
schmea.post('save', function(error, doc, next) {
  if (error.name === 'MongoError' && error.code === 11000) {
    next(new Error('email must be unique'));
  } else {
    next(error);
  }
});
  
==============================
159 at  Fri Oct 22 2021 12:16:10 GMT+0100 (GMT+01:00)
==============================
