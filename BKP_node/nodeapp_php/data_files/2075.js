2075

Mon Oct 04 2021 19:28:28 GMT+0100 (GMT+01:00)

  code-examples  javascript  vue router 404 page  ?

const ROUTER_INSTANCE = new VueRouter({
            mode: "history",
            routes: [{
                        path: "/",
                        component: HomeComponent
                    }, // ... other routes ...         // and finally the default route, when none of the above matches:         { path: "*", component: PageNotFound }     ] })

