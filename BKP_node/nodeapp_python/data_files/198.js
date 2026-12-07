198

Mon Oct 04 2021 19:24:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular random number between 1 and 10  ?

function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomNumber(min, max) {
    return Math.random() * (max - min) + min;
}

