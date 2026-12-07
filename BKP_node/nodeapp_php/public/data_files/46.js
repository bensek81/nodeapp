46

Tue Oct 12 2021 10:12:06 GMT+0000 (temps universel coordonné)

 Add 2 hours to current time in cakephp

DATE_ADD(MemberBookFacility.time, INTERVAL 1 hour) <= '  if (isset($data_search["time_start"]) && !empty(trim($data_search["time_start"]))) {   $conditions['
TIME(MemberBookFacility.time) >= '] = $data_search["time_start"];	// date('
H: i ', strtotime($data_search["time_start"])); }  if (isset($data_search["time_end"]) && !empty(trim($data_search["time_end"]))) {   $conditions['
DATE_ADD(MemberBookFacility.time, INTERVAL 1 hour) <= '] = $data_search["time_end"];	// date('
H: i ', strtotime($data_search["time_end"])); }

