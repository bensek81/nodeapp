4125

Tue Oct 12 2021 11:00:35 GMT+0100 (GMT+01:00)

 sql select first row

SELECT
  your_column
FROM
  your_table
WHERE
  your_condition
LIMIT
  5;
-- your limit of rows you want to show here
-- NOTE: This is for Oracle/PLSQL only  -- > EXAMPLE select *  from CONSUMERS where ROWNUM <= 1  /* -- > SYNTAX select *  from {yourTable} where ROWNUM <= {number-of-rows}  */
In MySQL,
top 50 rows are displayed by using this following query:
SELECT
  *
FROM
LIMIT
  0, 50;

