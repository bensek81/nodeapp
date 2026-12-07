==============================
 adding a prototype on vue using nuxt  
==============================
// create in plugins/hello export default ({ app }, inject) => {   // Inject $hello(msg) in Vue, context and store.   inject('hello', msg => console.log(`Hello ${msg}!`)) }  // add in nuxt.config.js export default {   plugins: ['~/plugins/hello.js'] }
  
==============================
359 at  Tue Oct 12 2021 13:26:38 GMT+0100 (GMT+01:00)
==============================
