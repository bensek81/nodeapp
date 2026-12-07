1587

Mon Oct 04 2021 19:27:24 GMT+0100 (GMT+01:00)

  code-examples  javascript  mongodb find like  ?

db.users.find({
    "name": /.*m.*/
});
db.users.find({
    "name": /m/
});
Items.find({
    "description": {
        $regex: ".*" + variable + ".*"
    }
}).fetch();
db.users.find({
    "name": /.*m.*/
})

