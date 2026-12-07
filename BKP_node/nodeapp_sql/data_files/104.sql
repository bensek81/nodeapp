104

Tue Oct 12 2021 10:53:43 GMT+0100 (GMT+01:00)

 Find most frequent value in SQL column

SELECT
  ` column `,
  COUNT(` column `) AS ` value_occurrence `
FROM
  ` my_table `
GROUP BY
  ` column `
ORDER BY
  ` value_occurrence ` DESC
LIMIT
  1;

