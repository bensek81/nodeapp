416

Mon Oct 04 2021 19:24:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  dec to hex javascript  ?

hexString = yourNumber.toString(16);
var rgbToHex = function(rgb) {
    var hex = Number(rgb).toString(16);
    if (hex.length < 2) {
        hex = "0" + hex;
    }
    return hex;
};

