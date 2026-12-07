117

Mon Oct 04 2021 19:24:09 GMT+0100 (GMT+01:00)

  code-examples  javascript  Validators pattern decimal and minus numbers  ?

new FormControl({
    value: field.value
}, [Validators.required, Validators.pattern(/^-?(0|[1-9]d*)?$/)])

