1060

Mon Oct 04 2021 19:26:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get scroll position  ?

function getYPosition() {
    var top = window.pageYOffset || document.documentElement.scrollTop
    return top;
}
document.documentElement.scrollTop = document.body.scrollTop = 1200;
document.documentElement.scrollLeft = document.body.scrollLeft = 600;
Code language: JavaScript(javascript)

