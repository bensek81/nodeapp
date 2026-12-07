1910

Mon Oct 04 2021 19:28:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  select onchange pass option value in angular 6  ?

< select(change) = "onChange($event.target.value)" > < option * ngFor = "let i of devices" > {
    {
        i
    }
} < /option> </select > onChange(deviceValue) {
    console.log(deviceValue);
}

