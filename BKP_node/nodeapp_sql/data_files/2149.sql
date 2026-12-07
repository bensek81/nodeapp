2149

Tue Oct 12 2021 10:57:15 GMT+0100 (GMT+01:00)

 mysql format date

DATE_FORMAT(date, format) -- E.g. SELECT DATE_FORMAT(dateField, '%m/%d/%Y') FROM TableName; -- See https://www.mysqltutorial.org/mysql-date_format/ for available formats
DATE_FORMAT(NOW(), '%M %e, %Y @ %h:%i %p') # Format is 'June 10, 2014 @ 06:52 PM' -- Converts 'dd.mm.yyyy' to date	(my_date_col is VARCHAR) SELECT STR_TO_DATE(my_date_col,'%d.%m.%Y') AS my_strdate FROM my_table; -- Converts 'dd.mm.yyyy' to 'YYYY-MM-DD' SELECT DATE_FORMAT(STR_TO_DATE(my_date_col,'%d.%m.%Y'), '%Y-%m-%d') AS my_strdate 	FROM my_table;
-- use DATE_FORMAT with %H %i -- SELECT DATE_FORMAT(MemberBookFacility.time, '%H:%i') "45": "09:00", "24": "10:00", "42": "11:00", "48": "12:00",  -- ONcakephp must use below format $this->virtualFields['time'] = "DATE_FORMAT(MemberBookFacility.time, '%H:%i')";	// using this for use concat 	 		return $this->find('list', array(           'conditions' => $conditions,           'fields' => array(             'MemberBookFacility.id',              'time',           ),           'order' => array(             'MemberBookFacility.time ASC',           ),         ));
use \ Datetime;
$ now = new DateTime();
echo $ now - > format('Y-m-d H:i:s');
/ / MySQL datetime format echo $ now - > getTimestamp();
/ / Unix Timestamp -- Since PHP 5.3
DECLARE df VARCHAR(20);
DECLARE dt VARCHAR(20);
SET
  df = DATE_FORMAT(_Datefrom, '%Y-%m-%d 00:00:00');
SET
  dt = DATE_FORMAT(_DateTo, '%Y-%m-%d 23:59:59');

