20

Tue Oct 12 2021 10:53:35 GMT+0100 (GMT+01:00)

 AND OR NOT operators sql

-----------------------SQL AND, OR, NOT OPERATORS------------------------------ AND: this operator displays a record if all conditions seperated by AND are true. OR: this operator displays a record if any of the conditions seperated by OR is true. NOT: this operator displays a record if the conditions is Not true.
(NOT) operator excluding given For example:
Select
  last_name,
  job_id
From
  Employees
Where
  "Not" job_id = 'ABC';

