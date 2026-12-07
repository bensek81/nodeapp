==============================
 frameworks  nodejs  how to check record successfully delete in mongodb node js  
==============================
Model.remove({ _id: req.body.id }, function(err) {
    if (!err) {
            message.type = 'notification!';
    }
    else {
            message.type = 'error';
    }
});
  
==============================
229 at  Thu Oct 14 2021 20:40:25 GMT+0100 (GMT+01:00)
==============================
