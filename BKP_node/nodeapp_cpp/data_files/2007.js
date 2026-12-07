2007

Mon Oct 04 2021 19:28:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  track window resize in vue  ?

created() {
        window.addEventListener("resize", this.myEventHandler);
    }, destroyed() {
        window.removeEventListener("resize", this.myEventHandler);
    }, methods: {
        myEventHandler(e) { // your code for handling resize...   } }

