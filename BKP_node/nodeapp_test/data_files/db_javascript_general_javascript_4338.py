==============================
 select onchange jquery get the selected option data attribute  
==============================
$('#country').on('change', function(){     let id = $(this).find(':selected').data('id');     console.log(id);   });
$(this).find(':selected').data('id')
  
==============================
4338 at  Tue Oct 12 2021 13:33:30 GMT+0100 (GMT+01:00)
==============================
