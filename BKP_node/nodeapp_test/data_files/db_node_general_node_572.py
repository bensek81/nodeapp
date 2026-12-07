==============================
 frameworks  nodejs  node js reuire json shows onject  
==============================
var readJson = (path, cb) => {
  fs.readFile(require.resolve(path), (err, data) => {
    if (err)
      cb(err)
    else
      cb(null, JSON.parse(data))
  })
}
  
==============================
572 at  Thu Oct 14 2021 20:41:25 GMT+0100 (GMT+01:00)
==============================
