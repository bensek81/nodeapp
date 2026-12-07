==============================
 how to remove child element in jquery  
==============================
//for remove the child in jquery you can use the below code $(".parent").empty();
//for remove the child in jquery you can use the below code $("selectorname").empty();
.remove("#elemnt_id .elemnt_class");
$('#record_nav ul li').on('click', function(e){       $('#record_nav ul li.selected').removeClass('selected');       $(this).addClass('selected');       $('.content').hide();       var id = $(this).data('target');       $(id).show();   });
  
==============================
1802 at  Tue Oct 12 2021 13:29:10 GMT+0100 (GMT+01:00)
==============================
