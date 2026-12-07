532

Mon Oct 04 2021 19:24:57 GMT+0100 (GMT+01:00)

  code-examples  javascript  find leap year javascript  ?

function isLeap(year) {
    if (year % 4 === 0) {
        if (year % 100 === 0) {
            if (year % 400 == 0) {
                return ("Leap year.");
            } else {
                return ("Not leap year.");
            }
        } else {
            return ("Leap year.");
        }
    } else {
        return ("Not leap year.");
    }
}

function isLeapYear(year) {
    if (year % 400 === 0 && year % 4 === 0) {
        return true
    } else {
        return false
    }
}

