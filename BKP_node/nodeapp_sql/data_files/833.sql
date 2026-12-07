833

Tue Oct 12 2021 10:54:58 GMT+0100 (GMT+01:00)

 delete from inner join sql

DELETE WorkRecord2
FROM
  WorkRecord2
  INNER JOIN Employee ON EmployeeRun = EmployeeNo
WHERE
  Company = '1'
  AND Date = '2013-05-06';

