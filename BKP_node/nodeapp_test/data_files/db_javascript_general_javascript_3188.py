==============================
 js export as name  
==============================
//2 ways: either export with alias or import with alias   //impor import { grettings as welsomeMessage } from './library.js' // Or export let grettings = "Welcome to Noob Learner"; export { grettings as welsomeMessage };   // export feature declared earlier as default export { myFunction as default };  // export individual features as default export default function () { ... } export default class { .. }  // each export overwrites the previous one 
  
==============================
3188 at  Tue Oct 12 2021 13:31:32 GMT+0100 (GMT+01:00)
==============================
