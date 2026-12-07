==============================
 frameworks  nodejs  how to create an async function from a string in node js  
==============================
// Shim for allowing async function creation via new Function
const AsyncFunction = Object.getPrototypeOf(async function(){}).constructor;

// Usage
const fetchPage = new AsyncFunction("url", "return await fetch(url);");
fetchPage("/").then(response => { ... });  
==============================
240 at  Thu Oct 14 2021 20:40:26 GMT+0100 (GMT+01:00)
==============================
