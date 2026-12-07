==============================
 javascript delete file  
==============================
const fs = require('fs')  const path = './file.txt'  try {   fs.unlinkSync(path)   //file removed } catch(err) {   console.error(err) } 
  
==============================
2211 at  Tue Oct 12 2021 13:29:52 GMT+0100 (GMT+01:00)
==============================
