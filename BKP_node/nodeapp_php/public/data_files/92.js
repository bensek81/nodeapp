92

Tue Oct 12 2021 10:12:11 GMT+0000 (temps universel coordonné)

 Convert String to Date and Date-Time in PHP

$time = strtotime('10/16/2003');
$newformat = date('Y-m-d', $time);
echo $newformat; // 2003-10-16 
$s = '06/10/2011 19:00:02';
$date = strtotime($s);
echo date('d/M/Y H:i:s', $date);
The above one is the one of the example of converting a string to date.echo $s - > format('Y-m-d');
The above one is another method
phpCopyecho $dateNew = DateTime::createFromFormat('m-d-Y', '03-08-2020') - > format('Y/m/d'); //output: 2020/03/08 
phpCopy$oldDate = strtotime('03/08/2020');
$newDate = date('Y-m-d', $time);
echo $newDate; //output: 2020-03-08 
phpCopyecho $dateNew = date_create_from_format("m-d-Y", "03-08-2020") - > format("Y-m-d"); //output: 2020/03/08

