682

Mon Oct 04 2021 19:25:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to access xpath in js  ?

function getElementByXpath(path) {
    return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}

