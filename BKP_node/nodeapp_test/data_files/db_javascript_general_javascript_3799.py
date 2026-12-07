==============================
 only numeric values are allow in input jquery  
==============================
//allow a number in textbox using jQuery. $('#valuepoints').keypress(function (e) {       var charCode = (e.which) ? e.which : event.keyCode;   if (String.fromCharCode(charCode).match(/[^0-9]/g))     return false; });   
//allow a number in textbox using jQuery. jQuery('.numbersOnly').keyup(function () {      this.value = this.value.replace(/[^0-9\.]/g,''); });
  
==============================
3799 at  Tue Oct 12 2021 13:32:36 GMT+0100 (GMT+01:00)
==============================
