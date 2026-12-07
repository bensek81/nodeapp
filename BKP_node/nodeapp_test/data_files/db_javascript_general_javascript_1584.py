==============================
 how to check the listeners on an object js  
==============================
getEventListeners(domElement) 
function listAllEventListeners() {   const allElements = Array.prototype.slice.call(document.querySelectorAll('*'));   allElements.push(document);   allElements.push(window);    const types = [];    for (let ev in window) {     if (/^on/.test(ev)) types[types.length] = ev;   }    let elements = [];   for (let i = 0; i < allElements.length; i++) {     const currentElement = allElements[i];     for (let j = 0; j < types.length; j++) {       if (typeof currentElement[types[j]] === 'function') {         elements.push({           "node": currentElement,           "type": types[j],           "func": currentElement[types[j]].toString(),         });       }     }   }    return elements.sort(function(a,b) {     return a.type.localeCompare(b.type);   }); }
  
==============================
1584 at  Tue Oct 12 2021 13:28:49 GMT+0100 (GMT+01:00)
==============================
