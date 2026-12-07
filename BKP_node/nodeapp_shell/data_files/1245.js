1245

Mon Oct 04 2021 19:26:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  javscript .split().reverse.joni  ?

//more compact way:  "my example text".split("").reverse().join("");
"this is a test string".split("").reverse().join("");

function reverse(str) {
    let reversed = "";
    for (var i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
const solution = (str) => str.split("").reverse().join("");

