91

Tue Oct 12 2021 10:12:11 GMT+0000 (temps universel coordonné)

 Convert DateTime to String in PHP

< ? php $date = new DateTime('2000-01-01');
echo $date - > format('Y-m-d H:i:s'); ? >
phpCopy$theDate = new DateTime('2020-03-08');
echo $stringDate = $theDate - > format('Y-m-d H:i:s'); //output: 2020-03-08 00:00:00 
phpCopy$date = date_create_from_format('d M, Y', '08 Mar, 2020');
echo $newFormat = date_format($date, "Y/m/d H:i:s"); //output: 2020/03/08 00:00:00 
phpCopy$dateFormat = new DateTime(); // this will return current date echo $stringDate = $date->format(DATE_ATOM);  //output: 2020-03-08T12:54:56+01:00 
phpCopy$date = explode("/", date('d/m/Y/h/i/s') list($day, $month, $year, $hour, $min, $sec) = $date);
echo $month.
'/'.$day.
'/'.$year.
' '.$hour.
':'.$min.
':'.$sec; //output: 03/08/2020 02:01:06 
phpCopydefine('DATE_ATOM', "Y-m-d\TH:i:sP");
define('DATE_COOKIE', "l, d-M-y H:i:s T");
define('DATE_ISO8601', "Y-m-d\TH:i:sO");
define('DATE_RFC822', "D, d M y H:i:s O");
define('DATE_RFC850', "l, d-M-y H:i:s T");
define('DATE_RFC1036', "D, d M y H:i:s O");
define('DATE_RFC1123', "D, d M Y H:i:s O");
define('DATE_RFC2822', "D, d M Y H:i:s O");
define('DATE_RFC3339', "Y-m-d\TH:i:sP");
define('DATE_RSS', "D, d M Y H:i:s O");
define('DATE_W3C', "Y-m-d\TH:i:sP");

