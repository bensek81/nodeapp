==============================
 open route in new tab vue router  
==============================
let routeData = this.$router.resolve({name: 'routeName', query: {data: "someData"}}); window.open(routeData.href, '_blank');
  
==============================
3810 at  Tue Oct 12 2021 13:32:37 GMT+0100 (GMT+01:00)
==============================
