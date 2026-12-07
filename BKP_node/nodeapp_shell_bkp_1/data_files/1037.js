1037

Mon Oct 04 2021 19:25:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript getPersons error  ?

run.addEventListener("click", () => {
    window.lib.getPersons((err, persons) => {
        if (err) {
            console.error(err);
        } else {
            console.log(persons);
        }
    });
});

