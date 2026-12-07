==============================
 how to set value select2  
==============================
$('#sel_users').select2().trigger('change');  $(document).ready(function(){    // Initialize Select2   $('#sel_users').select2();    // Set option selected onchange   $('#user_selected').change(function(){     var value = $(this).val();      // Set selected      $('#sel_users').val(value);     $('#sel_users').select2().trigger('change');    }); });
  
==============================
1838 at  Tue Oct 12 2021 13:29:14 GMT+0100 (GMT+01:00)
==============================
