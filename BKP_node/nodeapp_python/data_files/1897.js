1897

Mon Oct 04 2021 19:28:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  sanitise string js  ?

function sanitizeString(str) {
    str = str.replace(/[^a-z0-9áéíóúñü .,_-]/gim, "");
    return str.trim();
}

