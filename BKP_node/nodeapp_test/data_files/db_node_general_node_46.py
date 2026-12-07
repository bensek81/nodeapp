==============================
 frameworks  nodejs  Nodejs - non-flowing data stream  
==============================
import { createReadStream, ReadStream } from 'fs';

var readStream: ReadStream = createReadStream('./data.txt');

setTimeout(() => {
  const data = readStream.read(10);
  console.log(data);
}, 10);
  
==============================
46 at  Thu Oct 14 2021 20:39:48 GMT+0100 (GMT+01:00)
==============================
