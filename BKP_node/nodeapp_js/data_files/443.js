443

Mon Oct 04 2021 19:24:47 GMT+0100 (GMT+01:00)

  code-examples  javascript  disable text selection in js  ?

onselectstart = (e) => {
    e.preventDefault() console.log("nope!")
}

