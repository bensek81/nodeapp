==============================
 javascript getPersons error  
==============================
	run.addEventListener("click", () => {         window.lib.getPersons((err, persons) => {             if (err) {                 console.error(err);             } else {                 console.log(persons);             }         });     });
  
==============================
2303 at  Tue Oct 12 2021 13:30:02 GMT+0100 (GMT+01:00)
==============================
