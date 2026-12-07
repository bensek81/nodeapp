207

Mon Oct 04 2021 19:24:20 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular validators number only in reactive form  ?

new FormControl({
    value: field.value
}, [Validators.required, Validators.pattern(/^-?(0|[1-9]d*)?$/)])

