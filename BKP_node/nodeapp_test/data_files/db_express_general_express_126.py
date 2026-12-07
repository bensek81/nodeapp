==============================
express  express payloadtoolarge request entity too large bodyParser raw-body hydra-express  
==============================
GOTO node_modules\hydra-express\node_modules\raw-body\index.js

function readStream(stream, encoding, length, limit, callback) {

  	limit = 999999999999; //ADD THIS LINE HERE (TO OVERWRITE THE LIMIT)
    
    if (limit !== null && length !== null && length > limit) {
      return done(createError(413, 'request entity too large', {
        expected: length,
        length: length,
        limit: limit,
        type: 'entity.too.large'
      }))
    }
    
   ... 
   
}  
==============================
126 at  Fri Oct 22 2021 12:16:06 GMT+0100 (GMT+01:00)
==============================
