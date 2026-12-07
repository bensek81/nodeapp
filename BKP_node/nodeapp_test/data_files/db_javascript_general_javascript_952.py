==============================
 delete with unlinksync node  
==============================
const fs = require('fs')  const path = './file.txt'  try {   fs.unlinkSync(path)   //file removed } catch(err) {   console.error(err) } 
  
==============================
952 at  Tue Oct 12 2021 13:27:41 GMT+0100 (GMT+01:00)
==============================
