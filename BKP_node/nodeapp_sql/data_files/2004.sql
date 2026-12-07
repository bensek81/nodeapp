2004

Tue Oct 12 2021 10:56:59 GMT+0100 (GMT+01:00)

 mysql compare datetime to another datetime

Select
  *
From
  temp
where
  mydate > '2009-06-29 04:00:44';
Select
  *
From
  temp
where
  mydate > STR_TO_DATE('2009-06-29 04:00:44', '%Y-%m-%d %H:%i:%s');

