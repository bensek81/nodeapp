1150

Mon Oct 04 2021 19:26:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript regex check if string is empty  ?

function IsEmptyOrWhiteSpace(str) {
    return (str.match(/^s*$/) || []).length > 0;
}

