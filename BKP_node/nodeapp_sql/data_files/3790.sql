3790

Tue Oct 12 2021 11:00:01 GMT+0100 (GMT+01:00)

 sql compare data from two tables

-- Oracle  -- Example SELECT *  FROM Table1 -- the table containing extra records   MINUS   SELECT *    FROM Table2;  -- Syntax  SELECT *  FROM <table-1> -- the table containing extra records   MINUS   SELECT *    FROM <table-2>;
select
  *
from
  tableA minus
select
  *
from
  tableB

