861

Mon Oct 04 2021 19:25:34 GMT+0100 (GMT+01:00)

  code-examples  javascript  if json valide js  ?

function IsJsonString(str) {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
}
Uncaught SyntaxError: Unexpected token c in JSON at position 1

