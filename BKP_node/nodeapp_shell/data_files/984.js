984

Mon Oct 04 2021 19:25:48 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript convert number to hex  ?

hexString = yourNumber.toString(16);
yourNumber = parseInt(hexString, 16);
number = 255 h = parseInt(number, 10).toString(16) // Result: "ff"  // Add Padding h = h.padStart(6, "0") // Result: "0000ff"

