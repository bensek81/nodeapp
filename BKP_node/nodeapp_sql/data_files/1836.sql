1836

Tue Oct 12 2021 10:56:41 GMT+0100 (GMT+01:00)

 minus oracle exemple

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

