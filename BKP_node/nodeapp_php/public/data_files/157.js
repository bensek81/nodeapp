157

Tue Oct 12 2021 10:12:17 GMT+0000 (temps universel coordonné)

 How to calculate the difference between two dates

$datetime1 = new DateTime('2020-10-11 16:52:52');
$datetime2 = new DateTime('2020-10-13 16:52:52');
$interval = $datetime1 - > diff($datetime2);
echo $interval - > format('%a days');

