==============================
 Cannot find module './data.json'. Consider using '--resolveJsonModule' to import module with '.json' extension  
==============================
add to tsconfig.json  { 	...     "resolveJsonModule": true   } }
import {default as a} from "a.json"; a.primaryMain
  
==============================
169 at  Mon Oct 11 2021 12:22:14 GMT+0100 (GMT+01:00)
==============================
