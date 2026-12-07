==============================
 get checked checkbox jquery by name  
==============================
//option 1: checkboxes.filter(":checked").map(function () {     return this.value; }).get()  //Option 2 var selected = []; $('[name="price[]"]:checked').each(function(checkbox) { selected.push(checkbox); });
  
==============================
1334 at  Tue Oct 12 2021 13:28:24 GMT+0100 (GMT+01:00)
==============================
