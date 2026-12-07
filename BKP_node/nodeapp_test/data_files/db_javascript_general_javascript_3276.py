==============================
 js method string remove extra spaces  
==============================
str.replace(/\s+/g, '')
str = str.replace(/\s/g, '');
const sentence = '    My string with a    lot   of Whitespace.  '.replace(/\s+/g, ' ').trim()  // 'My string with a lot of Whitespace.' 
  
==============================
3276 at  Tue Oct 12 2021 13:31:41 GMT+0100 (GMT+01:00)
==============================
