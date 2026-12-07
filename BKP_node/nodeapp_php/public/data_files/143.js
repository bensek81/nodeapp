143

Tue Oct 12 2021 10:12:16 GMT+0000 (temps universel coordonné)

 Get the Current Date and Time in PHP

$today = date("F j, Y, g:i a"); // October 30, 2019, 10:42 pm $today = date("D M j G:i:s T Y"); // Wed Oct 30 22:42:18 UTC 2019 $today = date("Y-m-d H:i:s");     // 2019-10-30 22:42:18(MySQL DATETIME format)
date_default_timezone_set('Asia/Kolkata');
echo date("Y-m-d H:i:s"); // time in India
phpCopy < ? php $DateAndTime = date('m-d-Y h:i:s a', time());
echo "The current date and time are $DateAndTime."; ? >
phpCopy < ? php $Object = new DateTime();
$DateAndTime = $Object - > format("d-m-Y h:i:s a");
echo "The current date and time are $DateAndTime."; ? >
phpCopy < ? php date_default_timezone_set('Europe/Amsterdam');
$DateAndTime = date('m-d-Y h:i:s a', time());
echo "The current date and time in Amsterdam are $DateAndTime.\n";
date_default_timezone_set('America/Toronto');
$DateAndTime2 = date('m-d-Y h:i:s a', time());
echo "The current date and time in Toronto are $DateAndTime2."; ? >
phpCopy < ? php $Object = new DateTime();
$Object - > setTimezone(new DateTimeZone('Europe/Amsterdam'));
$DateAndTime = $Object - > format("d-m-Y h:i:s a");
echo "The current date and time in Amsterdam are $DateAndTime.\n";
$Object - > setTimezone(new DateTimeZone('America/Toronto'));
$DateAndTime = $Object - > format("d-m-Y h:i:s a");
echo "The current date and time in Toronto are $DateAndTime."; ? >

