1073

Mon Oct 04 2021 19:26:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript how to check for an empty object  ?

function isObjectEmpty(obj) {
    return Object.keys(obj).length === 0;
}

function isEmptyObject(obj) {
    return !Object.keys(obj).length;
}

