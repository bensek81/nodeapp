53

Tue Oct 12 2021 12:26:05 GMT+0000 (temps universel coordonné)

 Cannot find module './data.json'. Consider using '--resolveJsonModule' to import module with '.json' extension

add to tsconfig.json {
    ..."resolveJsonModule": true
}
}
import {
    default as a
} from "a.json";
a.primaryMain

