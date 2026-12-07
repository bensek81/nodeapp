==============================
 frameworks  nodejs  get value from path variable node js  
==============================
exports.doIt = function(req, res, next) {
    var group = new Group(req.body);

    console.log(req.params);

    group.userId = req.params.userId;

    group.save(new dataCallbacks(req, res, next, "Group").insert());
});  
==============================
206 at  Thu Oct 14 2021 20:40:21 GMT+0100 (GMT+01:00)
==============================
