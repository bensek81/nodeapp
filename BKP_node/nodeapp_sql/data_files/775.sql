775

Tue Oct 12 2021 10:54:52 GMT+0100 (GMT+01:00)

 date format mysql

DATE_FORMAT(date, format) -- E.g. SELECT DATE_FORMAT(dateField, '%m/%d/%Y') FROM TableName; -- See https://www.mysqltutorial.org/mysql-date_format/ for available formats
-- Converts 'dd.mm.yyyy' to date	(my_date_col is VARCHAR) SELECT STR_TO_DATE(my_date_col,'%d.%m.%Y') AS my_strdate FROM my_table; -- Converts 'dd.mm.yyyy' to 'YYYY-MM-DD' SELECT DATE_FORMAT(STR_TO_DATE(my_date_col,'%d.%m.%Y'), '%Y-%m-%d') AS my_strdate 	FROM my_table;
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
DATE: stocke une date au format AAAA - MM - JJ (
  Ann & eacute;
e - Mois - Jour
);
TIME: stocke un moment au format HH: MM: SS (Heures: Minutes: Secondes);
DATETIME: stocke la combinaison d 'une date et d' un moment de la journ & eacute;
e au format AAAA - MM - JJ HH: MM: SS.Ce type de champ est donc plus pr & eacute;
cis;
TIMESTAMP: stocke le nombre de secondes pass & eacute;
es depuis le 1er janvier 1970 & agrave;
00 h 00 min 00 s;
YEAR: stocke une ann & eacute;
e,
soit au format AA,
soit au format AAAA.

