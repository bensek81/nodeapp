3879

Tue Oct 12 2021 11:00:10 GMT+0100 (GMT+01:00)

 sql difference between two tables

(
  SELECT
    *
  FROM
    T1 MINUS
  SELECT
    *
  FROM
    T2
) -- Rows that are in T1 but not in T2 UNION ALL (SELECT * FROM T2 MINUS SELECT * FROM T1);  -- Rows that are in T2 but not in T1
-- Oracle  -- Example SELECT *  FROM Table1 -- the table containing extra records   MINUS   SELECT *    FROM Table2;  -- Syntax  SELECT *  FROM <table-1> -- the table containing extra records   MINUS   SELECT *    FROM <table-2>;
select
  *
from
  tableA minus
select
  *
from
  tableB

