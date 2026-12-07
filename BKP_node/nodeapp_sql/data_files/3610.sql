3610

Tue Oct 12 2021 10:59:42 GMT+0100 (GMT+01:00)

 select row from mysql where date more than 30 days

mysql >
delete from
  DemoTable
where
  UserMessageSentDate < now() - interval 30 DAY;
Query OK,
3 rows affected (0.11 sec)

