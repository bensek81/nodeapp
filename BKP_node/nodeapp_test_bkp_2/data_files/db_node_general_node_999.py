==============================
 frameworks  nodejs  write buffer to file in node  
==============================
/*
	Using nodejs' fs module you can create a WriteStream
    to handle raw stream of bytes and buffers.
*/

const path = "path/to/the/file";

array = BigInt64Array(0);
buffer = Buffer.from(array.buffer)

fs.createWriteStream(path).write(buffer);fs = require('fs');
fs.writeFile('helloworld.txt', 'Hello World!', function (err) {
  if (err) return console.log(err);
  console.log('Hello World > helloworld.txt');
});
  
==============================
999 at  Thu Oct 14 2021 20:42:34 GMT+0100 (GMT+01:00)
==============================
