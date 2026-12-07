==============================
 node cron schedule specific time  
==============================
const CronJob = require('../lib/cron.js').CronJob;  console.log('Before job instantiation'); let date = new Date(); date.setSeconds(date.getSeconds()+2); const job = new CronJob(date, function() { 	const d = new Date(); 	console.log('Specific date:', date, ', onTick at:', d); }); console.log('After job instantiation'); job.start();
  
==============================
3657 at  Tue Oct 12 2021 13:32:22 GMT+0100 (GMT+01:00)
==============================
