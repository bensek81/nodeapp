702

Mon Oct 04 2021 19:25:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to check if a string contains only spaces in javascript  ?

let str = "    ";
if (!str.replace(/s/g, "").length) {
    console.log("string only contains whitespace (ie. spaces, tabs or line breaks)");
}

