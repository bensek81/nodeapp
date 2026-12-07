==============================
 convert 24 hours to 12 hours javascript  
==============================
function tConvert (time) {   // Check correct time format and split into components   time = time.toString ().match (/^([01]\d|2[0-3])(:)([0-5]\d)(:[0-5]\d)?$/) || [time];    if (time.length > 1) { // If time format correct     time = time.slice (1);  // Remove full string match value     time[5] = +time[0] < 12 ? 'AM' : 'PM'; // Set AM/PM     time[0] = +time[0] % 12 || 12; // Adjust hours   }   return time.join (''); // return adjusted time or original string }  tConvert ('18:00:00');
var suffix = hour >= 12 ? "PM":"AM"; var hours = ((hour + 11) % 12 + 1) + suffix
javascript code 24 hr into 12 hre format
convert 24 hore into 12 hr  javascript code
  
==============================
809 at  Tue Oct 12 2021 13:27:25 GMT+0100 (GMT+01:00)
==============================
