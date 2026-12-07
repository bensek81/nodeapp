306

Mon Oct 04 2021 19:24:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  checking if a character is an alphabet in js  ?

function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}

