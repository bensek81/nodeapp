==============================
 frameworks  nodejs  nodejs write to log file  
==============================
var access = fs.createWriteStream(dir + '/node.access.log', { flags: 'a' })
      , error = fs.createWriteStream(dir + '/node.error.log', { flags: 'a' });

// redirect stdout / stderr
proc.stdout.pipe(access);
proc.stderr.pipe(error);  
==============================
837 at  Thu Oct 14 2021 20:41:58 GMT+0100 (GMT+01:00)
==============================
