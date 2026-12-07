==============================
 html get selected option javascript  
==============================
<select id="ddlViewBy">   <option value="1">test1</option>   <option value="2" selected="selected">test2</option>   <option value="3">test3</option> </select>  <script>     var e = document.getElementById("ddlViewBy"); 	var strUser = e.value; // 2 	var strUser = e.options[e.selectedIndex].text; //test2 </script>
  
==============================
1888 at  Tue Oct 12 2021 13:29:19 GMT+0100 (GMT+01:00)
==============================
