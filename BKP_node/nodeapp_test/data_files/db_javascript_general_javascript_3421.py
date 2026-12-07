==============================
 json encode escape  
==============================
<?php /*  * Escaping the reverse-solidus character ("/", slash) is optional in JSON.  *  * This can be controlled with the JSON_UNESCAPED_SLASHES flag constant in PHP.  *  * @link http://stackoverflow.com/a/10210433/367456  */     $url = 'http://www.example.com/';  echo json_encode($url), "\n";  echo json_encode($url, JSON_UNESCAPED_SLASHES), "\n";
<?php /*  * Escaping the reverse-solidus character ("/", slash) is optional in JSON.  *  * This can be controlled with the JSON_UNESCAPED_SLASHES flag constant in PHP.  *  * @link http://stackoverflow.com/a/10210433/367456  */      $url = 'http://www.example.com/';  echo json_encode($url), "\n";  echo json_encode($url, JSON_UNESCAPED_SLASHES), "\n";
  
==============================
3421 at  Tue Oct 12 2021 13:31:55 GMT+0100 (GMT+01:00)
==============================
