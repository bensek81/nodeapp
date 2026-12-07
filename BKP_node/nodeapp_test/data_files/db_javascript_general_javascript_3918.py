==============================
 query params vuejs  
==============================
 http://localhost:8000?name=John&email=john@gmail.com   parameters = this.$route.query  console.log(parameters)   name = this.$route.query.name  console.log(name)
//we can configure the routes to receive data via the url //first configure the route so it can receive data:  const routes=[ . . {path : '/page/:id?', name='page', component: Page}, . .  //inside the Page component we can get the data:    name:'Page',   mounted(){      this.url_data=this.$route.params.id;     },   data(){    return{      url_data: null     };   }         //the data can be then used in the template section of the component   <h2> {{url_data}}</h2>
const resolved = this.$router.resolve({   name: 'SomeRouteName',   params: { id: item.id } }) resolved.href // '/some-route-name/:id'
  
==============================
3918 at  Tue Oct 12 2021 13:32:48 GMT+0100 (GMT+01:00)
==============================
