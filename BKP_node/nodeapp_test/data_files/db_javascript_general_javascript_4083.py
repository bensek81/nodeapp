==============================
 react setupproxy  
==============================
const { createProxyMiddleware } = require('http-proxy-middleware');  module.exports = function(app) {   app.use(     '/api',     createProxyMiddleware({       target: 'http://localhost:5000',       changeOrigin: true,     })   ); };
  
==============================
4083 at  Tue Oct 12 2021 13:33:04 GMT+0100 (GMT+01:00)
==============================
