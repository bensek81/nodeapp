535

Mon Oct 04 2021 19:24:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  findbyid and delete mongoose await  ?

Subscriber.findByIdAndRemove(subscriberId).then(() => {
    res.locals.redirect = "/subscribers";
    next();
}).catch(error => {
    console.log(`Error deleting subscriber by ID: ${error.message}`);
    next();
});

