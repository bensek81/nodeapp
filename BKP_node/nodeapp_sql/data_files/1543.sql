1543

Tue Oct 12 2021 10:56:13 GMT+0100 (GMT+01:00)

 how to use rank function in sql

BY LOVE SINGH,
Here,
name
and id is the column name of the table tbltest.SELECT name,
RANK () OVER (
  ORDER BY
    id DESC
) price_rank
FROM
  tbltest;

