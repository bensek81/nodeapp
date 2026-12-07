1858

Mon Oct 04 2021 19:28:01 GMT+0100 (GMT+01:00)

  code-examples  javascript  remove element by class  ?

function removeElementsByClass(className) {
    var elements = document.getElementsByClassName(className);
    while (elements.length > 0) {
        elements[0].parentNode.removeChild(elements[0]);
    }
}

