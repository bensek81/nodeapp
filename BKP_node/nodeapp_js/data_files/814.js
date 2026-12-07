814

Mon Oct 04 2021 19:25:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to remove space in input field html  ?

let input = document.getElementsByName("my_input")[0];
let val = input.value.replace(/s/g, "");
alert(val);

