1154

Mon Oct 04 2021 19:26:16 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript regex french phone number  ?

function regexPhoneNumber(str) {
    const regexPhoneNumber = /^((+)33|0)[1-9](d{2}){4}$/;
    if (str.match(regexPhoneNumber)) {
        return true;
    } else {
        return false;
    }
}
let phoneNumber = "+33777777777";
console.log(regexPhoneNumber(phoneNumber));

