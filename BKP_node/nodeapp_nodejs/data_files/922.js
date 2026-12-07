922

Thu Oct 14 2021 20:42:09 GMT+0100 (GMT+01:00)

 frameworks  nodejs  secure random nodejs

// Synchronous
const buf = crypto.randomBytes(256);
console.log(
    `${buf.length} bytes of random data: ${buf.toString('hex')}`);

