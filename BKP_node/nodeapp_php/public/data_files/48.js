48

Tue Oct 12 2021 10:12:06 GMT+0000 (temps universel coordonné)

 Add days to date in PHP

< ? php // PHP program to add days to $Date     // Declare a date  $date = "2019-05-10";     // Add days to date and display it  echo date('Y-m-d', strtotime($date. ' + 10 days'));     ?> 
$date = "Mar 03, 2011";
$date = strtotime($date);
$date = strtotime("+7 day", $date);
echo date('M d, Y', $date); <
? php // adding extra days to date       // Steps: 	// 1) using carbon     // 2) using strtotime            //Step 1   $date = date('Y M d h:i:s') // 2020 09 22 22:09:26 UTC      $new_date = Carbon::parse($date->addDays(1); // adds extra day                                // Step 2   $date = date('Y M d h:i:s') // 2020 09 22 22:09:26 UTC      echo $new_date = date('Y M d h:i:s', strtotime($date. '+1 day')); ?>
$start_date = "2015/03/02";
$date = strtotime($start_date);
$date = strtotime("+7 day", $date);
echo date('Y/m/d', $date);
$date = new DateTime('2020-11-24');
$date - > add(new DateInterval("P9D"));
echo $date - > format('Y-m-d');
$date = date('Y-m-d', strtotime("+1 day"));

