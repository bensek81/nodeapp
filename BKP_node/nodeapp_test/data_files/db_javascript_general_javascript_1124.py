==============================
 eslint disable block  
==============================
alert('foo'); // eslint-disable-line  // eslint-disable-next-line alert('foo'); 
const message = 'foo'; console.log(message); // eslint-disable-line no-console  // eslint-disable-next-line no-console console.log(message);
/* eslint-disable */
/* eslint-disable */ // Block / line of code /* eslint-enable */
 /* eslint-disable */
/* eslint-disable no-alert, no-console */  alert('foo'); console.log('bar');  /* eslint-enable no-alert, no-console */ 
  
==============================
1124 at  Tue Oct 12 2021 13:27:59 GMT+0100 (GMT+01:00)
==============================
