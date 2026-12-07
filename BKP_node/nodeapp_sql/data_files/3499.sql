3499

Tue Oct 12 2021 10:59:31 GMT+0100 (GMT+01:00)

 reutrn string after character sql

select
  right(col, charindex('-', reverse(col)) - 1)

