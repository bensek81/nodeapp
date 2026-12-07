730

Mon Oct 04 2021 19:25:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to disable ctrl key using javascript  ?

document.addEventListener("keydown", function(event) {
    if (event.ctrlKey) {
        event.preventDefault();
    }
});

