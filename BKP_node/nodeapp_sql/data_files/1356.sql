1356

Tue Oct 12 2021 10:55:51 GMT+0100 (GMT+01:00)

 how to find the most occuring in SQL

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

