==============================
 vue redirect to route  
==============================
<button @click="goToHome()"> </button>  //inside the script section, define the function:  methods:{    goToHome(){    this.$router.push('/home');        }   }  //if the route accepts params, you can also use this.$router.push({name:'home', params: {id: '[paramdata]'}}); 
// Use this in a lifecycle method this.$router.push('/login');
this.$router.push({ name: 'routename' })
  
==============================
4693 at  Tue Oct 12 2021 13:34:07 GMT+0100 (GMT+01:00)
==============================
