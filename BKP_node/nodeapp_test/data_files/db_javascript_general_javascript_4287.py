==============================
 router-link vue  
==============================
<router-link :to="{ name: 'user', params: { userId: 123 }}">User</router-link>  <router-link :to="{ path: 'register', query: { plan: 'private' }}">   Register </router-link>    <router-link :to="{ path: 'home' }">Home</router-link>
//Syntax - this.$router.push(path); this.$router.push("/path");
<router-link to="/home">Home</router-link>
vue add router # Vue CLI
this.$router.options.routes
  
==============================
4287 at  Tue Oct 12 2021 13:33:25 GMT+0100 (GMT+01:00)
==============================
