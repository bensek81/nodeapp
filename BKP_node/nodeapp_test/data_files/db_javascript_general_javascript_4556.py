==============================
 track window resize in vue  
==============================
created() {   window.addEventListener("resize", this.myEventHandler); }, destroyed() {   window.removeEventListener("resize", this.myEventHandler); }, methods: {   myEventHandler(e) {     // your code for handling resize...   } }
  
==============================
4556 at  Tue Oct 12 2021 13:33:51 GMT+0100 (GMT+01:00)
==============================
