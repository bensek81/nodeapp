==============================
 how to access xpath in js  
==============================
function getElementByXpath(path) {   return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue; }
  
==============================
1535 at  Tue Oct 12 2021 13:28:44 GMT+0100 (GMT+01:00)
==============================
