53

Tue Oct 12 2021 10:53:38 GMT+0100 (GMT+01:00)

 Concatenate columns in table

/*  Takes several columns to form a single name  */
select
  concat(prefix, ' ', first, ' ', last, ' ', suffix) as title
from
  names

