==============================
 jquery toggle checkbox  
==============================
checkBoxes.attr("checked", !checkBoxes.attr("checked"));
$("#chkAll").on("click",function(){     $("input[name=checkBoxName]").prop("checked",$(this).prop("checked")); }); 
$(document).ready(function() {     $("#select-all-teammembers").click(function() {         var checkBoxes = $("input[name=recipients\\[\\]]");         checkBoxes.prop("checked", !checkBoxes.prop("checked"));     });                  }); 
  
==============================
3073 at  Tue Oct 12 2021 13:31:21 GMT+0100 (GMT+01:00)
==============================
