46

Thu Oct 14 2021 19:39:48 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  Nodejs - non-flowing data stream

import {
    createReadStream,
    ReadStream
} from 'fs';

var readStream: ReadStream = createReadStream('./data.txt');

setTimeout(() => {
    const data = readStream.read(10);
    console.log(data);
}, 10);

