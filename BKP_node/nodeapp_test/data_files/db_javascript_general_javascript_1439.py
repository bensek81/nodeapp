==============================
 get value of selected checkbox jquery  
==============================
$('#checkbox_id:checked').val(); //if checkbox is selected than gets its value
console.log($('input[name="locationthemes"]:checked').serialize());  //or  $('input[name="locationthemes"]:checked').each(function() {    console.log(this.value); });
$("#merge_button").click(function(event){     event.preventDefault();     var searchIDs = $("#find-table input:checkbox:checked").map(function(){       return $(this).val();     }).get(); // <----     console.log(searchIDs); }); 
  
==============================
1439 at  Tue Oct 12 2021 13:28:34 GMT+0100 (GMT+01:00)
==============================
