1103

Tue Oct 12 2021 10:55:26 GMT+0100 (GMT+01:00)

 get from database the most recent data limit by 5

$ result = mysql_query(
  "SELECT * FROM notes WHERE note_author_id='$u_id' ORDER BY date_time DESC LIMIT 0, 10"
);

