299

Mon Oct 04 2021 19:24:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  check if object is empty javascript  ?

function isObjectEmpty(obj) {
    return Object.keys(obj).length === 0;
}

function isEmptyObject(obj) {
    return !Object.keys(obj).length;
}
const empty = {}; /* -------------------------   Plain JS for Newer Browser ----------------------------*/
Object.keys(empty).length === 0 && empty.constructor === Object // true /* -------------------------   Lodash for Older Browser ----------------------------*/ _.isEmpty(empty) // true
    //when this.state.errors object is empty  if (Object.keys(this.state.errors).length == 0) {   this.props.updateUser(user);   this.props.navigation.goBack(); }
    >
    !!Object.keys(obj).length;
obj && Object.keys(obj).length === 0 && obj.constructor === Object

