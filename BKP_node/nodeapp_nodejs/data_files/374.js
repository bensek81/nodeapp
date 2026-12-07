374

Thu Oct 14 2021 20:40:41 GMT+0100 (GMT+01:00)

 frameworks  nodejs  jwt verify nodejs

jwt.verify(token, 'shhhhh', function(err, decoded) {
    console.log(decoded.foo) // bar
});

