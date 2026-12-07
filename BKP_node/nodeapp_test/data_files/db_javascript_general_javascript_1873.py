==============================
 how to use session using javascript  
==============================
BY LOVE sessionStorage.setItem("SessionName", "SessionValue");
<script type="text/javascript">     function GetUserName()     {          var username = '<%= Session["UserName"] %>';         alert(username );     } </script>
<script type="text/javascript"> function SetUserName() {     var userName = "Shahid Bhat";     '<%Session["UserName"] = "' + userName + '"; %>';      alert('<%=Session["UserName"] %>'); } </script>
  
==============================
1873 at  Tue Oct 12 2021 13:29:17 GMT+0100 (GMT+01:00)
==============================
