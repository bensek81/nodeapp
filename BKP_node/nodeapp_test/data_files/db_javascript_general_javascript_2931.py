==============================
 jquery get selected text from multiselect  
==============================
$('.select2-multi option').prop('selected','true').map(option => option.value).join(',');
 $("#id :selected").each(function (i,sel) {    alert($(sel).text());  }); 
$("#fm_delivery_or_collection option:selected").each(function () {    var $this = $(this);    if ($this.length) {     var selText = $this.text();     console.log(selText);    } }); 
var text = $('#selector option:selected').toArray().map(item => item.text).join(); 
  
==============================
2931 at  Tue Oct 12 2021 13:31:06 GMT+0100 (GMT+01:00)
==============================
