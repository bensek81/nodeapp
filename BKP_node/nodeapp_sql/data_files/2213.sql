2213

Tue Oct 12 2021 10:57:21 GMT+0100 (GMT+01:00)

 mysql increment value by 1 in update

mysql_query(
  "     UPDATE member_profile      SET points = points + 1     WHERE user_id = '".$ userid."' "
);

