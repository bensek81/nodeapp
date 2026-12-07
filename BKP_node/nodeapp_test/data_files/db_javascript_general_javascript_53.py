==============================
 Cannot find module './data.json'. Consider using '--resolveJsonModule' to import module with '.json' extension  
==============================
add to tsconfig.json  { 	...     "resolveJsonModule": true   } }
import {default as a} from "a.json"; a.primaryMain
  
==============================
53 at  Tue Oct 12 2021 13:26:05 GMT+0100 (GMT+01:00)
==============================
