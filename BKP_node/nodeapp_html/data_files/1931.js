1931

Mon Oct 04 2021 19:28:10 GMT+0100 (GMT+01:00)

  code-examples  javascript  setinterval in angular 6  ?

ngOnInit() {
    this.battleInit();
    this.id = setInterval(() => {
        this.battleInit();
    }, 5000);
}
ngOnDestroy() {
    if (this.id) {
        clearInterval(this.id);
    }
}

