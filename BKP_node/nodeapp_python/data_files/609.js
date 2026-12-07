609

Mon Oct 04 2021 19:25:05 GMT+0100 (GMT+01:00)

  code-examples  javascript  get day js  ?

switch (new Date().getDay()) {
    case 0:
        day = "Sunday";
        break;
    case 1:
        day = "Monday";
        break;
    case 2:
        day = "Tuesday";
        break;
    case 3:
        day = "Wednesday";
        break;
    case 4:
        day = "Thursday";
        break;
    case 5:
        day = "Friday";
        break;
    case 6:
        day = "Saturday";
}
var d = new Date();
var n = d.toLocaleString("en-US", {
    "weekday": "long"
}); // Monday n += "
" + d.toLocaleString("
en - US ", { "
weekday ": "
short " }); // Mon n += "
" + d.toLocaleString("
en - US ", { "
weekday ": "
narrow " }); // M
var d = new Date();
var n = d.getDay();
Date.getDay() // Javascript date getDay() method returns the day of the week for the specified // date according to local time. The value returned by getDay() is an integer  // corresponding to the day of the week: 0 for Sunday, 1 for Monday, 2 for Tuesday, and so on.

