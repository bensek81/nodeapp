3336

Tue Oct 12 2021 10:59:15 GMT+0100 (GMT+01:00)

 postgresql with example

With CTE AS (
  Select
    ID,
    NAME,
    AGE,
    ADDRESS,
    SALARY
  FROM
    COMPANY
)
Select
  *
From
  CTE;

