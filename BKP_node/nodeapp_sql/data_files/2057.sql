2057

Tue Oct 12 2021 10:57:04 GMT+0100 (GMT+01:00)

 mysql date greater than 30 days

SELECT
  *
FROM
  my_table
WHERE
  created_at > DATE_SUB(NOW(), INTERVAL 1 DAY) mysql >
delete from
  DemoTable
where
  UserMessageSentDate < now() - interval 30 DAY;
Query OK,
3 rows affected (0.11 sec)

