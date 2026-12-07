1574

Tue Oct 12 2021 10:56:16 GMT+0100 (GMT+01:00)

 implode in sql query

$ sql = "SELECT * FROM table WHERE comp_id IN ('".implode("','", array_map('mysql_real_escape_string', $ arr))."')";

