137

Tue Oct 12 2021 10:53:46 GMT+0100 (GMT+01:00)

 JOIN Multiple Select Statements as tables

SELECT
  t1.ks,
  t1.[ # Tasks ],
  COALESCE(t2.[ # Late ], 0) AS [ # Late ]
FROM
  (
    SELECT
      ks,
      COUNT(*) AS '# Tasks'
    FROM
      Table
    GROUP BY
      ks
  ) t1
  LEFT JOIN (
    SELECT
      ks,
      COUNT(*) AS '# Late'
    FROM
      Table
    WHERE
      Age > Palt
    GROUP BY
      ks
  ) t2 ON (t1.ks = t2.ks);

