703

Mon Oct 04 2021 19:25:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to check if a string has only alphabets in javascript  ?

if (!/[^a-zA-Z]/.test(word))

function isLetter(str) {
    return str.length === 1 && str.match(/[a-z]/i);
}

