==============================
express  add multiple params to express params  
==============================
app.get('/hello/:firstname/:lastname', (req, res) => {
	console.log(req.params);
	res.send('hello ' + req.params.firstname + ' ' + req.params.lastname);
});app.get('/fruit/:fruitName/:fruitColor', function(req, res) {
    var data = {
        "fruit": {
            "apple": req.params.fruitName,
            "color": req.params.fruitColor
        }
    }; 

    send.json(data);
});
  
==============================
20 at  Fri Oct 22 2021 12:15:54 GMT+0100 (GMT+01:00)
==============================
