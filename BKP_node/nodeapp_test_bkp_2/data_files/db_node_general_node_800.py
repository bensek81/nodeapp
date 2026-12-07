==============================
 frameworks  nodejs  nodejs redirect to url  
==============================
// In Express
router.get('*',function(req,res){  
    res.redirect('http://exmple.com'+req.url)
})
response.writeHead(301,
  {Location: 'http://whateverhostthiswillbe:8675/'+newRoom}
);
response.end();
  
==============================
800 at  Thu Oct 14 2021 20:41:53 GMT+0100 (GMT+01:00)
==============================
