3979

Tue Oct 12 2021 11:00:20 GMT+0100 (GMT+01:00)

 sql last updated

select
  *
from
  sys.objects
order by
  modify_date desc
UPDATE
  TableName
SET
  column1 = 1,
  column2 = 2 OUTPUT DELETED.*
WHERE
  < condition >;

