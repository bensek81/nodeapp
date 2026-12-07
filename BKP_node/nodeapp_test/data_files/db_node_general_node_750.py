==============================
 frameworks  nodejs  nodejs get all folders in directory  
==============================
const getAllFromDir = source =>
      fs.readdirSync(source).map(name => path.join(source, name));
      console.log(getDirectories("C:/"));const { readdirSync } = require('fs')

const getDirectories = source =>
  readdirSync(source, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name)  
==============================
750 at  Thu Oct 14 2021 20:41:47 GMT+0100 (GMT+01:00)
==============================
