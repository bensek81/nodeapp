1424

Mon Oct 04 2021 19:27:02 GMT+0100 (GMT+01:00)

  code-examples  javascript  js is element descendant  ?

const isDescendant = (child, parent) => parent.contains(child);
/* if you want to check deeply nested children*/
const isDescendant = (el, parentId) => {
        let isChild = false
        if (el.id === parentId) { //is this the element itself?     isChild = true   }    while (el = el.parentNode) {     if (el.id == parentId) {       isChild = true     }   }   return isChild }

