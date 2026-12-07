93

Tue Oct 12 2021 12:26:09 GMT+0000 (temps universel coordonné)

 Error: algorithms should be set

expressJwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['RS256']
});
expressJwt({
    secret: process.env.JWT_SECRET,
    algorithms: ['RS256']
});
expressJwt({
    secret: 'secret',
    algorithms: ['HS256']
})

