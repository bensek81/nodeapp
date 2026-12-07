1035

Mon Oct 04 2021 19:25:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript generate a random number between two numbers thats not 1  ?

function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

