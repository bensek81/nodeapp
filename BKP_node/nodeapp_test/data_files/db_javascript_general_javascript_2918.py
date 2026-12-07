==============================
 jquery get element id  
==============================
$(this).attr('id')
var myId = $(this).attr('id'); alert( myId );
	var rid = $(this).attr('id');	//for dynamically created elements
alert($(this).attr('id'))
var myId = $("#test").prop("id"); 
<script> $(document).ready(function(){     $("#myBtn").click(function(){         var elmId = $("#test").attr("id");         alert(elmId);     }); }); </script>  <body>     <div id="testDiv">Data of the Div</div>     <br>     <button type="button" id="myBtn">Show Div ID</button> </body>
  
==============================
2918 at  Tue Oct 12 2021 13:31:05 GMT+0100 (GMT+01:00)
==============================
