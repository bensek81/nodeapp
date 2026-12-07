==============================
 vue router 404 page  
==============================
const ROUTER_INSTANCE = new VueRouter({     mode: "history",     routes: [         { path: "/", component: HomeComponent },         // ... other routes ...         // and finally the default route, when none of the above matches:         { path: "*", component: PageNotFound }     ] }) 
  
==============================
4694 at  Tue Oct 12 2021 13:34:07 GMT+0100 (GMT+01:00)
==============================
