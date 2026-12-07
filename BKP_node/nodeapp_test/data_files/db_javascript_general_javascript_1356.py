==============================
 get element by xpath  
==============================
function getElementByXpath(path) {   return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue; }
document.evaluate('XPATH HERE', document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  
==============================
1356 at  Tue Oct 12 2021 13:28:26 GMT+0100 (GMT+01:00)
==============================
