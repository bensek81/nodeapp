==============================
 frameworks  nodejs  delete all files in a folder with nodejs  
==============================
rmDir = function(dirPath, removeSelf) {
  try { var files = fs.readdirSync(dirPath); }
  catch(e) { return; }
  if (files.length > 0)
    for (var i = 0; i < files.length; i++) {
      var filePath = dirPath + '/' + files[i];
      if (fs.statSync(filePath).isFile())
        fs.unlinkSync(filePath);
      else
        rmDir(filePath);
    }
  if (removeSelf)
    fs.rmdirSync(dirPath);
};  
==============================
140 at  Thu Oct 14 2021 20:40:00 GMT+0100 (GMT+01:00)
==============================
