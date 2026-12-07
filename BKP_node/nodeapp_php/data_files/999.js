999

Mon Oct 04 2021 19:25:51 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript date difference in months  ?

function monthDiff(d1, d2) {
    var months;
    months = (d2.getFullYear() - d1.getFullYear()) * 12;
    months -= d1.getMonth();
    months += d2.getMonth();
    return months <= 0 ? 0 : months;
}

