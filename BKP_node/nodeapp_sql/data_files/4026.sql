4026

Tue Oct 12 2021 11:00:25 GMT+0100 (GMT+01:00)

 sql open queyr

SELECT
  *
FROM
  OPENQUERY (
    < Linked Server >,
    'SELECT name FROM joe.titles WHERE name = ''NewTitle'''
  );

