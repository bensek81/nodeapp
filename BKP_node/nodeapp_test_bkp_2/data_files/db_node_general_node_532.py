==============================
 frameworks  nodejs  node js get time in timezone  
==============================
// Javascript timestamps are specified in milliseconds
let ts = 1581338765000;

let nz_date_string = new Date(ts).toLocaleString("en-US", { timeZone: "Pacific/Chatham" });

// rest of the code  
==============================
532 at  Thu Oct 14 2021 20:41:02 GMT+0100 (GMT+01:00)
==============================
