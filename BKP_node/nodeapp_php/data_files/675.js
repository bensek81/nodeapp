675

Mon Oct 04 2021 19:25:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  how many days old am i  ?

let date = [2000, 1, 1] // date[0] = year // date[1] = month // date[2] = date console.log((new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()) - new Date(date[0], date[1] - 1, date[2])) / 1000 / 60 / 60 / 24)

