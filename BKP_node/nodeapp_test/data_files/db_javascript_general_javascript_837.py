==============================
 copy text to clipboard jquery  
==============================
function copyToClipboard(element) {  var $temp = $("<input>");  $("body").append($temp);  $temp.val($(element).html()).select();  document.execCommand("copy");  $temp.remove(); }
document.execCommand("copy");
  
==============================
837 at  Tue Oct 12 2021 13:27:29 GMT+0100 (GMT+01:00)
==============================
