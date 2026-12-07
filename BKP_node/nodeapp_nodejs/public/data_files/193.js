193

Thu Oct 14 2021 19:40:12 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  get api json example nodejs

router.get('/students', function(req, res, next) {
    Student.find({}).then(function(students) {
        res.send(students);
    }).catch(next);
});

