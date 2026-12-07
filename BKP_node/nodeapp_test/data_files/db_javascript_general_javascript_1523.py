==============================
 how get value of json encode in laravel  
==============================
$json = '{"countryId":"84","productId":"1","status":"0","opId":"134"}'; $json = json_decode($json, true); echo $json['countryId']; echo $json['productId']; echo $json['status']; echo $json['opId'];
  
==============================
1523 at  Tue Oct 12 2021 13:28:43 GMT+0100 (GMT+01:00)
==============================
