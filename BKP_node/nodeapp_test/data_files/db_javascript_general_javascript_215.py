==============================
 Namespace 'google.maps' has no exported member 'MarkerChangeOptionEventNames'  
==============================
// It seems, that Angular 11 does not work properly in combination with  // @agm/core 3.0.0-beta.0 (newest version). Try to downgrade @agm/core to the previous  // version 1.1.0.  "dependencies": {     "@agm/core": "^1.1.0" }  // (run npm install after changing the agm version)
  
==============================
215 at  Tue Oct 12 2021 13:26:22 GMT+0100 (GMT+01:00)
==============================
