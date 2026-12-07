813

Mon Oct 04 2021 19:25:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to remove session data on tab close in redux  ?

window.onbeforeunload = function() {
    localStorage.clear();
}

