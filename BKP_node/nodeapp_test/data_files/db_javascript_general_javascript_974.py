==============================
 disable console log alert eslint  
==============================
/* eslint-disable no-debugger, no-console */ console.log('test') 
debugger // eslint-disable-line no-debugger 
/* eslint-disable no-debugger, no-console */ console.log('test') /* eslint-enable no-alert, no-console */ 
console.log('test') // eslint-disable-line no-console 
alert('test') // eslint-disable-line no-alert 
  
==============================
974 at  Tue Oct 12 2021 13:27:43 GMT+0100 (GMT+01:00)
==============================
