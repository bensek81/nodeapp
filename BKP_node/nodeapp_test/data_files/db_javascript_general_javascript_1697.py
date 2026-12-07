==============================
 how to get state from store in  action redux  
==============================
import store from '../store';  export const SOME_ACTION = 'SOME_ACTION'; export function someAction() {   let items = store.getState().items;   return {     type: SOME_ACTION,     items: items,   } }
  
==============================
1697 at  Tue Oct 12 2021 13:29:00 GMT+0100 (GMT+01:00)
==============================
