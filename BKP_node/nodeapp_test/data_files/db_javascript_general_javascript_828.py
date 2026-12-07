==============================
 convert utc time to local time moment  
==============================
const date = moment.utc().format(); console.log(date, "- now in UTC"); const local = moment.utc(date).local().format(); console.log(local, "- UTC now to local");
  
==============================
828 at  Tue Oct 12 2021 13:27:28 GMT+0100 (GMT+01:00)
==============================
