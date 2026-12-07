==============================
 get ckeditor textarea value in jquery  
==============================
<textarea name="DSC" class="materialize-textarea"></textarea> <script>   CKEDITOR.replace('DSC');   </script>  var desc = CKEDITOR.instances['DSC'].getData(); OR:  var desc = CKEDITOR.instances.DSC.getData();
  
==============================
1337 at  Tue Oct 12 2021 13:28:24 GMT+0100 (GMT+01:00)
==============================
