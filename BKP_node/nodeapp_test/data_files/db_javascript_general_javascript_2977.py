==============================
 jquery on click get element  
==============================
$(document).on("click",".appDetails", function () {    var clickedBtnID = $(this).attr('id'); // or var clickedBtnID = this.id    alert('you clicked on button #' + clickedBtnID); });
  
==============================
2977 at  Tue Oct 12 2021 13:31:10 GMT+0100 (GMT+01:00)
==============================
