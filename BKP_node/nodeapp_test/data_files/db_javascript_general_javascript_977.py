==============================
 disable eslint next line  
==============================
alert('foo'); // eslint-disable-line  // eslint-disable-next-line alert('foo'); 
alert('foo'); // eslint-disable-line  // eslint-disable-next-line alert('foo');  /* eslint-disable-next-line */ alert('foo');  alert('foo'); /* eslint-disable-line */ 
const message = 'foo'; console.log(message); // eslint-disable-line no-console  // eslint-disable-next-line no-console console.log(message);
/* eslint-disable */
console.log('disabled current'); // eslint-disable-line  // eslint-disable-next-line console.log('disabled this one');
 /* eslint-disable */
  
==============================
977 at  Tue Oct 12 2021 13:27:43 GMT+0100 (GMT+01:00)
==============================
