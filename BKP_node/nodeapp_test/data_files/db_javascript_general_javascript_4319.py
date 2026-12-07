==============================
 search functionality in jquery  
==============================
<input id="search-date1" class="pull-right" value="" placeholder="Search Material" type="text"/>   $('#search-date1').keyup(function(){   var value = this.value.toLowerCase();   $('.modal_iterator_row').each(function(){     var id = $(this).text().toLowerCase();     $(this).toggle(id.indexOf(value) !== -1);   }) });
  
==============================
4319 at  Tue Oct 12 2021 13:33:28 GMT+0100 (GMT+01:00)
==============================
