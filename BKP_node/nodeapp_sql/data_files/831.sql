831

Tue Oct 12 2021 10:54:58 GMT+0100 (GMT+01:00)

 delete dublicate rows sql

WITH CTE AS(
  SELECT
    [ col1 ],
    [ col2 ],
    [ col3 ],
    [ col4 ],
    [ col5 ],
    [ col6 ],
    [ col7 ],
    RN = ROW_NUMBER() OVER(
      PARTITION BY col1
      ORDER BY
        col1
    )
  FROM
    dbo.Table1
)
DELETE FROM
  CTE
WHERE
  RN > 1

