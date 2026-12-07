1042

Mon Oct 04 2021 19:25:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get date of last monday  ?

let prevMonday = new Date();
prevMonday = new Date(prevMonday.setDate(prevMonday.getDate() - (prevMonday.getDay() + 6) % 7)); // sets the date object to last Monday, if the current day is Monday, // set it to the current date  prevMonday = new Date(prevMonday.setHours(0,0,0)); // sets hours, mins, secs to 0

