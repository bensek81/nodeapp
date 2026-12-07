16

Mon Oct 04 2021 19:23:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  Basic JavaScript: Use Recursion to Create a Range of Numbers  ?

function rangeOfNumbers(startNum, endNum) {
    if (endNum - startNum === 0) {
        return [startNum];
    } else {
        var numbers = rangeOfNumbers(startNum, endNum - 1);
        numbers.push(endNum);
        return numbers;
    }
}
gfg h nhjytnrntnjymi, h fh dh g ffg d

function rangeOfNumbers(startNum, endNum) {
    if (endNum - startNum === 0) {
        return [startNum];
    } else {
        var numbers = rangeOfNumbers(startNum, endNum - 1);
        numbers.push(endNum);
        return numbers;
    }
}
gfg h nhjytnrntnjymi, h fh dh g ffg d

