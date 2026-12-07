2054

Mon Oct 04 2021 19:28:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  valid email patter check jquery  ?

function isEmail(email) {
    var regex = /^([a-zA-Z0-9_.+-])+@(([a-zA-Z0-9-])+.)+([a-zA-Z0-9]{2,4})+$/;
    return regex.test(email);
}

