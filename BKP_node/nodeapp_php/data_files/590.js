590

Mon Oct 04 2021 19:25:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  generate random number nodejs  ?

function getRandomNumberBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}
/** * Gets random int * @param min  * @param max  * @returns random int - min & max inclusive */
getRandomInt(min, max): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

