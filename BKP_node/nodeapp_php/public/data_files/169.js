169

Tue Oct 12 2021 10:12:18 GMT+0000 (temps universel coordonné)

 How to use my constants in Larvel

Create a file constants.php inside app / config / and put your settings in an array: < ? php //file : app/config/constants.php  return [ 	'ADMIN_NAME' => 'administrator' ];  Then anywhere in your controllers or views you can get the value by using Config Facade:  echo Config::get('constants.ADMIN_NAME');

