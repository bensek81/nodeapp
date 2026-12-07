==============================
 setinterval in angular 6  
==============================
ngOnInit() {   this.battleInit();   this.id = setInterval(() => {     this.battleInit();    }, 5000); }  ngOnDestroy() {   if (this.id) {     clearInterval(this.id);   } } 
  
==============================
4396 at  Tue Oct 12 2021 13:33:35 GMT+0100 (GMT+01:00)
==============================
