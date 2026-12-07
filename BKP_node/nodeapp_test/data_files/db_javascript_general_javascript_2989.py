==============================
 jquery only number allowed to 10 digit  
==============================
<script type="text/javascript">   $(document).ready(function() {	   $("#phone_work").attr("maxlength", "10");   $("#phone_work").keypress(function(e) {     var kk = e.which;     if(kk < 48 || kk > 57)       e.preventDefault();   }); }); </script>
  
==============================
2989 at  Tue Oct 12 2021 13:31:12 GMT+0100 (GMT+01:00)
==============================
