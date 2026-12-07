==============================
 cypress support ability to set viewport in `before`  
==============================
// pass viewport in cmd, this will over ride settings in cypress.json  "script_name": "./node_modules/.bin/cypress run --browser chrome --config viewportWidth=414,viewportHeight=896 --spec 'cypress/integration/file_name.js'"       
//add this in cypress.json {     "viewportWidth": 1280,   "viewportHeight": 720 }
  
==============================
903 at  Tue Oct 12 2021 13:27:35 GMT+0100 (GMT+01:00)
==============================
