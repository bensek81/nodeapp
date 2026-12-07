==============================
 button click redirection to another page vue  
==============================
<button @click="goToHome()"> </button>  //inside the script section, define the function:  methods:{    goToHome(){    this.$router.push('/home');        }   }  //if the route accepts params, you can also use this.$router.push({name:'home', params: {id: '[paramdata]'}}); 
  
==============================
580 at  Tue Oct 12 2021 13:27:02 GMT+0100 (GMT+01:00)
==============================
