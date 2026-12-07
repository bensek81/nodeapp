2085

Mon Oct 04 2021 19:28:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  website link regex stackoverflow  ?

var regex = new RegExp("^(https:\/\/www\.){1}([0-9A-Za-z-\.@:%_+~#=]+)+((\.[a-zA-Z]{2,3})+)(/(.)*)?(\?(.)*)?";);
if (regex.test("http://google.com")) {
    alert("Successful match");
} else {
    alert("No match");
}
var regex = new RegExp("^(http[s]?:\/\/(www\.)?|ftp:\/\/(www\.)?|www\.){1}([0-9A-Za-z-\.@:%_+~#=]+)+((\.[a-zA-Z]{2,3})+)(/(.)*)?(\?(.)*)?");
if (regex.test("http://google.com")) {
    alert("Successful match");
} else {
    alert("No match");
}
https ? : //(www.)?[-a-zA-Z0-9@:%._+~#=]{1,256}.[a-zA-Z0-9()]{1,6}([-a-zA-Z0-9()@:%_+.~#?&//=]*)

