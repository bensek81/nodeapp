967

Mon Oct 04 2021 19:25:46 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript check if object is empty  ?

function isObjectEmpty(obj) {
    return Object.keys(obj).length === 0;
}

function isEmptyObject(obj) {
    return !Object.keys(obj).length;
}
const empty = {}; /* -------------------------   Plain JS for Newer Browser ----------------------------*/
Object.keys(empty).length === 0 && empty.constructor === Object // true /* -------------------------   Lodash for Older Browser ----------------------------*/ _.isEmpty(empty) // true
    >
    !!Object.keys(obj).length;
obj && Object.keys(obj).length === 0 && obj.constructor === Object
Object.entries(objectToCheck).length === 0

