2468

Tue Oct 12 2021 10:57:46 GMT+0100 (GMT+01:00)

 mysql timestamp format

-- Use the FROM_UNIXTIME() function in MySQL select from_unixtime(timestamp) from my_tbl;
-- use DATE_FORMAT with %H %i -- SELECT DATE_FORMAT(MemberBookFacility.time, '%H:%i') "45": "09:00", "24": "10:00", "42": "11:00", "48": "12:00",  -- ONcakephp must use below format $this->virtualFields['time'] = "DATE_FORMAT(MemberBookFacility.time, '%H:%i')";	// using this for use concat 	 		return $this->find('list', array(           'conditions' => $conditions,           'fields' => array(             'MemberBookFacility.id',              'time',           ),           'order' => array(             'MemberBookFacility.time ASC',           ),         ));
INSERT INTO
...VALUES ('YYYY-MM-DD HH:MM:SS');

