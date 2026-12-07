==============================
 js is element descendant  
==============================
const isDescendant = (child, parent) => parent.contains(child);
/* if you want to check deeply nested children*/ const isDescendant = (el, parentId) => {   let isChild = false    if (el.id === parentId) { //is this the element itself?     isChild = true   }    while (el = el.parentNode) {     if (el.id == parentId) {       isChild = true     }   }   return isChild }
  
==============================
3257 at  Tue Oct 12 2021 13:31:39 GMT+0100 (GMT+01:00)
==============================
