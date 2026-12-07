407

Mon Oct 04 2021 19:24:42 GMT+0100 (GMT+01:00)

  code-examples  javascript  date add 1 hour javascript  ?

//JS function addHoursToDate(date, hours) {   return new Date(new Date(date).setHours(date.getHours() + hours)); }  //TS function addHoursToDate(date: Date, hours: number): Date {   return new Date(new Date(date).setHours(date.getHours() + hours)); }  let myDate = new Date();  console.log(myDate) console.log(addHoursToDate(myDate,2))
Date.prototype.addHours = function(h) {
    this.setTime(this.getTime() + (h * 60 * 60 * 1000));
    return this;
}

