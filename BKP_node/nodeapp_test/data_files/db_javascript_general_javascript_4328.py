==============================
 select2 tags set value jquery  
==============================
<select id="lang" >    <option value="1">php</option>    <option value="2">asp</option>    <option value="3">java</option> </select>  <script> 	$("#lang").select2().select2('val','1'); </script>
$('#mySelect').select2({   data: ['one','two'],   tags: true }); $('#mySelect').val(['one','two']).trigger('change')
  
==============================
4328 at  Tue Oct 12 2021 13:33:29 GMT+0100 (GMT+01:00)
==============================
