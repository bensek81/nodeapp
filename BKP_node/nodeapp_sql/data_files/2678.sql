2678

Tue Oct 12 2021 10:58:07 GMT+0100 (GMT+01:00)

 oracle compare tables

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

