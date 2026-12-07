46

Tue Oct 12 2021 12:26:04 GMT+0000 (temps universel coordonné)

 Basic JavaScript: Use Recursion to Create a Range of Numbers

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
__code - examples__javascript__Basic_JavaScript: _Use_Recursion_to_Create_a_Range_of_Numbers__ ?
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

