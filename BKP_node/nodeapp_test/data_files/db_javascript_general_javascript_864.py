==============================
 create file node javascript  
==============================
fs.writeFile('<fileName>',<contenet>, callbackFunction) 
var fs = require('fs');  fs.open('mynewfile2.txt', 'w', function (err,    file) {   if (err) throw err;   console.log('Saved!'); });
  var imagePath = path.join('/images/logo.png', 'logo.png');    if (fs.statSync(imagePath)) {      var bitmap = fs.readFileSync(imagePath);      var bufferImage = new Buffer(bitmap);       Magic = mmm.Magic;      var magic = new Magic(mmm.MAGIC_MIME_TYPE);      magic.detectFile(imagePath, function(err, result) {           if (err) throw err;           datas = [{"buffer": bufferImage, "mimetype": result, "originalname": path.basename(imagePath)}];           var JsonDatas= JSON.parse(JSON.stringify(datas));           log.notice(JsonDatas);      });  } 
  
==============================
864 at  Tue Oct 12 2021 13:27:31 GMT+0100 (GMT+01:00)
==============================
