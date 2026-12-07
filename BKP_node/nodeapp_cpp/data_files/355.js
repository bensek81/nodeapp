355

Mon Oct 04 2021 19:24:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  convert base64 string to byte array javascript  ?

Try this: function _base64ToArrayBuffer(base64) {
    var binary_string = window.atob(base64);
    var len = binary_string.length;
    var bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) {
        bytes[i] = binary_string.charCodeAt(i);
    }
    return bytes.buffer;
}

