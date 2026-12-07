75

Tue Oct 12 2021 10:12:09 GMT+0000 (temps universel coordonné)

 Carbon difference between two dates

$dt = Carbon::create(2012, 1, 31, 0);
$future = Carbon::create(2012, 1, 31, 0);
$future = $future - > addMonth();
echo $dt - > diffInDays($future); //31
$date1 - > toDateString() == $date2 - > toDateString()

