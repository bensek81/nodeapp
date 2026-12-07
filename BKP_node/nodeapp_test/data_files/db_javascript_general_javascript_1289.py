==============================
 fs.writefile  
==============================
// writefile.js  const fs = require('fs');  let lyrics = 'But still I\'m having memories of high speeds when the cops crashed\n' +               'As I laugh, pushin the gas while my Glocks blast\n' +               'We was young and we was dumb but we had heart';  // write to a new file named 2pac.txt fs.writeFile('2pac.txt', lyrics, (err) => {     // throws an error, you could also catch it here     if (err) throw err;      // success case, the file was saved     console.log('Lyric saved!'); }); 
const fs = require('fs');  fs.writeFile("/tmp/test", "Hey there!", function(err) {     if(err) {         return console.log(err);     }     console.log("The file was saved!"); });   // Or fs.writeFileSync('/tmp/test-sync', 'Hey there!');
const fs = require('fs');  fs.readFile('/Users/joe/test.txt', 'utf8' , (err, data) => {   if (err) {     console.error(err);     return   }   console.log(data); });
// write_stream.js  const fs = require('fs');  let writeStream = fs.createWriteStream('secret.txt');  // write some data with a base64 encoding writeStream.write('aef35ghhjdk74hja83ksnfjk888sfsf', 'base64');  // the finish event is emitted when all data has been flushed from the stream writeStream.on('finish', () => {     console.log('wrote all data to file'); });  // close the stream writeStream.end(); 
const fs = require('fs');  fs.readFile('file.txt', 'utf-8', (err, data) => {     if(err) {         throw err;     }     console.log(data); }); 
fs.readFile('filename', function read(err, data) {     if (err) {         throw err;     }     var content = data;        console.log(content);       });
  
==============================
1289 at  Tue Oct 12 2021 13:28:19 GMT+0100 (GMT+01:00)
==============================
