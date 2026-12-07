408

Mon Oct 04 2021 19:24:42 GMT+0100 (GMT+01:00)

  code-examples  javascript  date format french js  ?

const start = Date.now();
const date = new Date(start);
const formatted = date.toLocaleDateString("fr-FR") setTimeout(() => {
    console.log(formatted);
}, 2000); // output after two seconds: "02/09/2021"

