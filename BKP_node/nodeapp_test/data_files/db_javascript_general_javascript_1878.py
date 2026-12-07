==============================
 how use for loop in append attribute in jquery  
==============================
$('#date').append(     '<select id="date">'+     '<option value="0">- - SELECT - -</option>');     for(var i in data){     $('#date').append(     '<option value="">'+data[i]['date_time']+'</option>');     }); $('#date').append('</select>'); 
  
==============================
1878 at  Tue Oct 12 2021 13:29:18 GMT+0100 (GMT+01:00)
==============================
