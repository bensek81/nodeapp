181

Tue Oct 12 2021 10:12:19 GMT+0000 (temps universel coordonné)

 Interval Between Different Dates

$datetime1 = new DateTime('2009-10-11 12:12:00');
$datetime2 = new DateTime('2009-10-13 10:12:00');
$interval = $datetime1 - > diff($datetime2);
echo $interval - > format('%Y-%m-%d %H:%i:%s');

