548

Tue Oct 12 2021 10:54:29 GMT+0100 (GMT+01:00)

 compare date in sql

WHERE
  DATEDIFF(my_date, '2008-11-20') >= 0;
WHERE
  my_date >= '2008-11-20';
WHERE
  to_date(my_date, 'YYYY-MM-DD') >= '2008-11-20';
WHERE
  to_date(my_date, 'YYYY-MM-DD') >= to_date('2008-11-20', 'YYYY-MM-DD');

