==============================
 eslint ignore  
==============================
alert('foo'); // eslint-disable-line  // eslint-disable-next-line alert('foo'); 
const message = 'foo'; console.log(message); // eslint-disable-line no-console  // eslint-disable-next-line no-console console.log(message);
 /* eslint-disable */
/* eslint-disable no-alert, no-console */  alert('foo'); console.log('bar');  /* eslint-enable no-alert, no-console */ 
/* eslint-disable */  alert('foo');  /* eslint-enable */ 
/* eslint-disable */  //Put this comment ath the top of the file
  
==============================
1127 at  Tue Oct 12 2021 13:27:59 GMT+0100 (GMT+01:00)
==============================
