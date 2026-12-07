==============================
 frameworks  nodejs  nodejs set dns for request  
==============================
const { Resolver } = require('dns').promises;
const resolver = new Resolver();
resolver.setServers(['4.4.4.4']);

// This request will use the server at 4.4.4.4, independent of global settings.
resolver.resolve4('example.org').then((addresses) => {
  // ...
});

// Alternatively, the same code can be written using async-await style.
(async function() {
  const addresses = await resolver.resolve4('example.org');
})();  
==============================
817 at  Thu Oct 14 2021 20:41:55 GMT+0100 (GMT+01:00)
==============================
