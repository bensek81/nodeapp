==============================
 jquery display none  
==============================
The correct way to do this is to use show and hide:  $('#id').hide(); $('#id').show();  An alternate way is to use the jQuery css method:  $("#id").css("display", "none"); $("#id").css("display", "block");
$("#YourElementID").css("display","block"); 
// The correct way to do this is to use show and hide: <div id="check">    <h3> Hello we check hide / show by jquery </h3> </div>  //Syntex $('#yourid').hide(); $('#yourid').show();  // Example  $('#check').hide(); $('#check').show();  // Alternate way is to use the jQuery by css method:  //Syntex $("#yourid").css("display", "none"); $("#yourid").css("display", "block");  //Example $("#clear").css("display", "none"); $("#clear").css("display", "block");
$('li[style*="display: none"]') 
  
==============================
2887 at  Tue Oct 12 2021 13:31:01 GMT+0100 (GMT+01:00)
==============================
