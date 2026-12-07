2057

Mon Oct 04 2021 19:28:26 GMT+0100 (GMT+01:00)

  code-examples  javascript  validate email javascript regex  ?

function validateEmail(emailAdress) {
    let regexEmail = /^w+([.-]?w+)*@w+([.-]?w+)*(.w{2,3})+$/;
    if (emailAdress.match(regexEmail)) {
        return true;
    } else {
        return false;
    }
}
let emailAdress = "test@gmail.com";
console.log(validateEmail(emailAdress));

function validateEmail(email) {
    const re = /^(([^<>()[]\.,;:s@"]+(.[^<>()[]\.,;:s@"]+)*)|(".+"))@(([[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}.[0-9]{1,3}])|(([a-zA-Z-0-9]+.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

