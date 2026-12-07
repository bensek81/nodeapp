1856

Tue Oct 12 2021 10:56:43 GMT+0100 (GMT+01:00)

 ms sql left join select

SELECT
  *
FROM
  (
    SELECT
      [ column ]
    FROM
      [ table ]
  ) a
  LEFT JOIN (
    SELECT
      [ column1 ],
      [ columnn2 ]
    FROM
      [ table ]
  ) b ON a.column = b.column1
SELECT
  *
FROM
  (
    SELECT
      [ UserID ]
    FROM
      [ User ]
  ) a
  LEFT JOIN (
    SELECT
      [ TailUser ],
      [ Weight ]
    FROM
      [ Edge ]
    WHERE
      [ HeadUser ] = 5043
  ) b ON a.UserId = b.TailUser

