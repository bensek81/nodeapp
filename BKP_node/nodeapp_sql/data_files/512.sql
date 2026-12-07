512

Tue Oct 12 2021 09:54:26 GMT+0000 (temps universel coordonné)

 check if string is a number sql

Select
  CASE
    WHEN isnumeric([ fieldname ]) THEN 'Valid'
    ELSE 'Invalid" END

