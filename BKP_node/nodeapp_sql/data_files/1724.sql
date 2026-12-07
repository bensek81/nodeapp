1724

Tue Oct 12 2021 10:56:30 GMT+0100 (GMT+01:00)

 kill mysql processlist in whose time more than 200

mysql >
select
  group_concat(concat('KILL ', id, ';'))
from
  information_schema.processlist
where
  user = 'root'
  and time > 500;
mysql > source / tmp / a.txt;

