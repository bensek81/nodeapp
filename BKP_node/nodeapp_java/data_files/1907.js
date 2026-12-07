1907

Mon Oct 04 2021 19:28:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  select all children javascript  ?

/* SELECT using PARENT.childNodes */
let allChildren = document.querySelector("#parentSelector").childNodes /* PRINT */
for (let i = 0; i < allChildren.length; i++) {
    console.log("Child #", i + 1, allChildren[i])
}

