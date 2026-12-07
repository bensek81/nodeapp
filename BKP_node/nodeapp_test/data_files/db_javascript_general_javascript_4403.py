==============================
 settimeout in angular  
==============================
// var that = this;                             // no need of this line this.messageSuccess = true;  setTimeout(()=>{                           //<<<---using ()=> syntax       this.messageSuccess = false;  }, 3000);
function myClick() {   setTimeout(     function() {       document.getElementById('div1').style.display='none';       document.getElementById('div2').style.display='none';     }, 5000); }
  
==============================
4403 at  Tue Oct 12 2021 13:33:36 GMT+0100 (GMT+01:00)
==============================
