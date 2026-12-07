67

Tue Oct 12 2021 10:12:08 GMT+0000 (temps universel coordonné)

 Calculate the Difference Between Two Dates Using PHP

//get Date diff as intervals  $d1 = new DateTime("2018-01-10 00:00:00"); $d2 = new DateTime("2019-05-18 01:23:45"); $interval = $d1->diff($d2); $diffInSeconds = $interval->s; //45 $diffInMinutes = $interval->i; //23 $diffInHours   = $interval->h; //8 $diffInDays    = $interval->d; //21 $diffInMonths  = $interval->m; //4 $diffInYears   = $interval->y; //1  //or get Date difference as total difference $d1 = strtotime("2018-01-10 00:00:00"); $d2 = strtotime("2019-05-18 01:23:45"); $totalSecondsDiff = abs($d1-$d2); //42600225 $totalMinutesDiff = $totalSecondsDiff/60; //710003.75 $totalHoursDiff   = $totalSecondsDiff/60/60;//11833.39 $totalDaysDiff    = $totalSecondsDiff/60/60/24; //493.05 $totalMonthsDiff  = $totalSecondsDiff/60/60/24/30; //16.43 $totalYearsDiff   = $totalSecondsDiff/60/60/24/365; //1.35
<
? php
function dateDifference($start_date, $end_date) { // calulating the difference in timestamps      $diff = strtotime($start_date) - strtotime($end_date);           // 1 day = 24 hours      // 24 * 60 * 60 = 86400 seconds     return ceil(abs($diff / 86400)); }   // start date  $start_date = "2016-01-02";   // end date  $end_date = "2016-01-21";   // call dateDifference() function to find the number of days between two dates $dateDiff = dateDifference($start_date, $end_date);   echo "Difference between two dates: " . $dateDiff . " Days "; ?> 
    $period = new DatePeriod(new DateTime('2010-10-01'), new DateInterval('P1D'), new DateTime('2010-10-05')); //Which should get you an array with DateTime objects.   //To iterate  foreach ($period as $key => $value) {     //$value->format('Y-m-d')        }
    $timeFirst = strtotime('2011-05-12 18:20:20');
    $timeSecond = strtotime('2011-05-13 18:20:20');
    $differenceInSeconds = $timeSecond - $timeFirst;
    $firstDate = "2019-01-01";
    $secondDate = "2020-03-04";
    $dateDifference = abs(strtotime($secondDate) - strtotime($firstDate));
    $years = floor($dateDifference / (365 * 60 * 60 * 24));
    $months = floor(($dateDifference - $years * 365 * 60 * 60 * 24) / (30 * 60 * 60 * 24));
    $days = floor(($dateDifference - $years * 365 * 60 * 60 * 24 - $months * 30 * 60 * 60 * 24) / (60 * 60 * 24));
    echo $years.
    " year,  ".$months.
    " months and ".$days.
    " days"; //output: 1 year, 2 months and 3 days
    phpCopy$firstDate = "2019-01-01";
    $secondDate = "2020-03-04";
    $dateDifference = abs(strtotime($secondDate) - strtotime($firstDate));
    $years = floor($dateDifference / (365 * 60 * 60 * 24));
    $months = floor(($dateDifference - $years * 365 * 60 * 60 * 24) / (30 * 60 * 60 * 24));
    $days = floor(($dateDifference - $years * 365 * 60 * 60 * 24 - $months * 30 * 60 * 60 * 24) / (60 * 60 * 24));
    echo $years.
    " year,  ".$months.
    " months and ".$days.
    " days"; //output: 1 year, 2 months and 3 days

