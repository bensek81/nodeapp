2525

Tue Oct 12 2021 10:57:51 GMT+0100 (GMT+01:00)

 mysql where in array

-- SQL SELECT * FROM table WHERE column IN('value1','value2','value3')  -- Javascript $string="1,2,3,4,5"; $array=array_map('intval', explode(',', $string)); $array = implode("','",$array); $query=mysqli_query($conn, "SELECT name FROM users WHERE id IN ('".$array."')");
$ sql = 'SELECT *            FROM `table`           WHERE `id` IN ('.implode(',', array_map('intval', $ array)).')';

