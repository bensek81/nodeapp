==============================
 eslint disable  
==============================
//add this block comment in the first line //it must be a BLOCK comment!!!  /* eslint-disable */
alert('foo'); // eslint-disable-line  // eslint-disable-next-line alert('foo'); 
const message = 'foo'; console.log(message); // eslint-disable-line no-console  // eslint-disable-next-line no-console console.log(message);
/* eslint-disable */
/* eslint-disable */ // Block / line of code /* eslint-enable */
 /* eslint-disable */
  
==============================
1123 at  Tue Oct 12 2021 13:27:59 GMT+0100 (GMT+01:00)
==============================
