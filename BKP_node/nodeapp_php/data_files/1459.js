1459

Mon Oct 04 2021 19:27:06 GMT+0100 (GMT+01:00)

  code-examples  javascript  js regex password  ?

var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})");
RegEx Description ^ The password string will start this way( ? = .*[a - z]) The string must contain at least 1 lowercase alphabetical character( ? = .*[A - Z]) The string must contain at least 1 uppercase alphabetical character( ? = .*[0 - 9]) The string must contain at least 1 numeric character( ? = .*[!@ #$ % ^ & * ]) The string must contain at least one special character, but we are escaping reserved RegEx characters to avoid conflict( ? = . {
        8,
    }) The string must be eight characters or longer by - Nic Raboy ^
    ( ? = .*[a - z])( ? = .*[A - Z])( ? = .*[0 - 9])( ? = .*[!@ #$ % ^ & * ])( ? = . {
        8,
    })
str.match(/^(?=.*d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/)
var strongRegex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})");

