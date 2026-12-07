==============================
 vue pdf vue jest  
==============================
// add this to jest.config.js const esModules = ['vue-pdf', 'vue-resize-sensor'].join('|')  module.exports = {   ....   transformIgnorePatterns: [`<rootDir>/node_modules/(?!(${esModules}))`] }
  
==============================
4691 at  Tue Oct 12 2021 13:34:06 GMT+0100 (GMT+01:00)
==============================
