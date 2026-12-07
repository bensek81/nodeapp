364

Mon Oct 04 2021 19:24:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  convert utc time to local time moment  ?

const date = moment.utc().format();
console.log(date, "- now in UTC");
const local = moment.utc(date).local().format();
console.log(local, "- UTC now to local");

