1427

Mon Oct 04 2021 19:27:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  js is object empty  ?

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
// because Object.entries(new Date()).length === 0; // we have to do some additional check Object.entries(obj).length === 0 && obj.constructor === Object

