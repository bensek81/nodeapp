2587

Tue Oct 12 2021 10:57:57 GMT+0100 (GMT+01:00)

 nvl operator in sql

(NVL) replaces NULL
values
  with same type default value provided.For Example =
Select
  NVL(commission_percentage, 0)
From
  Employees;

