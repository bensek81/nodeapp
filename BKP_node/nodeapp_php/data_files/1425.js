1425

Mon Oct 04 2021 19:27:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  js is empty object  ?

function isObjectEmpty(obj) {
    return Object.keys(obj).length === 0;
}

function isEmptyObject(obj) {
    return !Object.keys(obj).length;
}
const empty = {}; /* -------------------------   Plain JS for Newer Browser ----------------------------*/
Object.keys(empty).length === 0 && empty.constructor === Object // true /* -------------------------   Lodash for Older Browser ----------------------------*/ _.isEmpty(empty) // true
if (Object.keys(obj).length === 0) {} >
!!Object.keys(obj).length;
Object.entries(objectToCheck).length === 0

