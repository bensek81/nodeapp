3747

Tue Oct 12 2021 10:59:56 GMT+0100 (GMT+01:00)

 sql arithmetic operators

You use the operators in any clause (
  except
  the
  From
    clause
) With Date
and Timestamp - can only use addition
and subtraction
Add
  (+),
  Subtract (-),
  Multiply (*),
  Divide (/) +
Add
  & ndash;
Subtract * Multiply / Divide % Modulo (Between) operator same as ">= <=" For example:
Select
  *
From
  Employees
Where
  salary Between 4000 AND 6000;
(NOT) operator excluding given For example:
Select
  last_name,
  job_id
From
  Employees
Where
  "Not" job_id = 'ABC';
(IN) operator in sql like "OR" operator For example:
Select
  *
From
  employees
Where
  department_id "IN" (60, 90);
(Like) Operator for partial searches using wildcard '%'
and '_' For Example:
Select
  *
From
  Employees
Where
  last_name LIKE '_a%';
(Top N results)
Select
  *
From
  Employees
Where
  ROWNUM <= 5;
(NVL) replaces NULL
values
  with same type default value provided.For Example =
Select
  NVL(commission_percentage, 0)
From
  Employees;

