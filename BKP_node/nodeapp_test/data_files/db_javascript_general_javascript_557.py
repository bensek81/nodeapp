==============================
 bootstrap datetimepicker onchange event  
==============================
$('#Release').on('dp.change', function(e){      var formatedValue = e.date.format(e.date._f);     console.log(formatedValue); })
$('.datepicker').datepicker()     .on(picker_event, function(e) {         // `e` here contains the extra attributes     }); 
  
==============================
557 at  Tue Oct 12 2021 13:26:58 GMT+0100 (GMT+01:00)
==============================
