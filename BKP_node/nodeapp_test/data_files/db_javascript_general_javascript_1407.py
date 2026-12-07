==============================
 get select2 selected value  
==============================
//initialize $('#mySelect2').select2('data'); //get selected value $('#mySelect2').find(':selected');
alert("Selected value is: "+$(".leaderMultiSelctdropdown").select2("val"));  alternatively, if you used a regular selectbox as base, you should be able to use the normal jquery call, too:  alert("Selected value is: "+$(".leaderMultiSelctdropdown").val());
  
==============================
1407 at  Tue Oct 12 2021 13:28:31 GMT+0100 (GMT+01:00)
==============================
