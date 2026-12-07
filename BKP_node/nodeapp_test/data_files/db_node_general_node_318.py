==============================
 frameworks  nodejs  how to understand if nodejs is out of memory  
==============================
const used = process.memoryUsage().heapUsed / 1024 / 1024;
console.log(`The script uses approximately ${Math.round(used * 100) / 100} MB`);  
==============================
318 at  Thu Oct 14 2021 20:40:35 GMT+0100 (GMT+01:00)
==============================
