1125

Mon Oct 04 2021 19:26:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript pad number with leading zeros  ?

function padLeadingZeros(num, size) {
    var s = num + "";
    while (s.length < size) s = "0" + s;
    return s;
}
padLeadingZeros(57, 3); // "057"  padLeadingZeros(57, 4); //"0057"

