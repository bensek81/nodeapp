==============================
 nuxt cannot read $refs of undefined  
==============================
// Check the components methods: // Ex: export default {    watchQuery(newQuery, oldQuery) {      // Cannot read $refs of undefined is the page hasn't been created    	 const test = this.$refs.test    } }
  
==============================
3765 at  Tue Oct 12 2021 13:32:33 GMT+0100 (GMT+01:00)
==============================
