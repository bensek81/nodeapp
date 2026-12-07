==============================
 nodejs fs delete file  
==============================
const fs = require('fs')  const path = './file.txt'  try {   fs.unlinkSync(path)   //file removed } catch(err) {   console.error(err) }
const fs = require('fs')  const path = './file.txt'  try {   fs.unlinkSync(path)   //file removed } catch(err) {   console.error(err) } 
   var fs = require('fs');  fs.unlink('mynewfile2.txt', function (err) {      if (err) throw err;   console.log('File deleted!'); }); 
var fs = require('fs');                     const url = '/media/uploads/' + uniqueFileName;                     fs.access(url, fs.F_OK, async (err, ac) => {                         if (err) {                             return res.status(500).send({                                 message: "Error",                                 statusCode: 500                             });                         } else {                             await fs.unlink(url, (ferr, fc) => {                                  if (ferr) {                                     console.log('Error Occure On File Deletion!');                                     return res.status(500).send({                                         message: "Error",                                         statusCode: 500                                     });                                 } else { //                                    saveDuplicatedUser();                                     console.log('File deleted!');                                     return res.status(200).send({                                         message: "Error",                                         statusCode: 200                                     });                                 }                             });                         }                     });                 
  
==============================
3712 at  Tue Oct 12 2021 13:32:28 GMT+0100 (GMT+01:00)
==============================
