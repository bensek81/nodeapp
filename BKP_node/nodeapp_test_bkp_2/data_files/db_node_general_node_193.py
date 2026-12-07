==============================
 frameworks  nodejs  get api json example nodejs  
==============================
router.get('/students',function(req,res,next){    Student.find({}).then(function(students){        res.send(students);    }).catch(next);});  
==============================
193 at  Thu Oct 14 2021 20:40:12 GMT+0100 (GMT+01:00)
==============================
