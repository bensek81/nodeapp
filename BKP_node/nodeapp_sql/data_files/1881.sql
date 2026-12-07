1881

Tue Oct 12 2021 10:56:46 GMT+0100 (GMT+01:00)

 multiple count in sql

SELECT
  distributor_id,
  count(*) AS Total,
  sum(
    CASE
      WHEN inflevel = 'exec' THEN 1
      ELSE 0
    END
  ) AS ExecCount,
  sum(
    CASE
      WHEN inflevel = 'personal' THEN 1
      ELSE 0
    END
  ) AS PersonalCount
FROM
  yourtable
GROUP BY
  distributor_id

