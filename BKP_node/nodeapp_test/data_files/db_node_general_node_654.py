==============================
 frameworks  nodejs  node schedule every minute  
==============================
var rule = new schedule.RecurrenceRule();

rule.minute = new schedule.Range(0, 59, 5);

schedule.scheduleJob(rule, function(){
    console.log(rule);
    console.log('Today is recognized by Rebecca Black!---------------------------');
});
  
==============================
654 at  Thu Oct 14 2021 20:41:37 GMT+0100 (GMT+01:00)
==============================
