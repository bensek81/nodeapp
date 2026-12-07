==============================
 findbyid and delete mongoose await  
==============================
Subscriber.findByIdAndRemove(subscriberId)    .then(() => {     res.locals.redirect = "/subscribers";     next();    })    .catch(error => {     console.log(`Error deleting subscriber by ID: ${error.message}`);     next();    }); 
  
==============================
1217 at  Tue Oct 12 2021 13:28:11 GMT+0100 (GMT+01:00)
==============================
