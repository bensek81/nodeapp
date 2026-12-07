1536

Tue Oct 12 2021 10:14:39 GMT+0000 (temps universel coordonné)

 how to calculate days between two dates in php

$startDate = new DateTime("2019-10-27");
$endDate = new DateTime("2020-04-11");
$difference = $endDate - > diff($startDate);
echo $difference - > format("%a"); <
? php
function dateDifference($start_date, $end_date) { // calulating the difference in timestamps      $diff = strtotime($start_date) - strtotime($end_date);           // 1 day = 24 hours      // 24 * 60 * 60 = 86400 seconds     return ceil(abs($diff / 86400)); }   // start date  $start_date = "2016-01-02";   // end date  $end_date = "2016-01-21";   // call dateDifference() function to find the number of days between two dates $dateDiff = dateDifference($start_date, $end_date);   echo "Difference between two dates: " . $dateDiff . " Days "; ?>

