==============================
 get input value on keypress jquery  
==============================
$('#dSuggest').keypress(function() {     var dInput = this.value;     console.log(dInput);     $(".dDimension:contains('" + dInput + "')").css("display","block"); });
  
==============================
1379 at  Tue Oct 12 2021 13:28:28 GMT+0100 (GMT+01:00)
==============================
