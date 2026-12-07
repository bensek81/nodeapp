==============================
 frameworks  nodejs  node scheduler rules  
==============================
const job = schedule.scheduleJob('0 1 * * *', function(fireDate){
  console.log('This job was supposed to run at ' + fireDate + ', but actually ran at ' + new Date());
});  
==============================
655 at  Thu Oct 14 2021 20:41:37 GMT+0100 (GMT+01:00)
==============================
