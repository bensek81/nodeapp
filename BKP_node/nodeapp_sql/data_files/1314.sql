1314

Tue Oct 12 2021 10:55:47 GMT+0100 (GMT+01:00)

 how to delete duplicate rows in oracle

DELETE FROM
  your_table
WHERE
  rowid not in (
    SELECT
      MIN(rowid)
    FROM
      your_table
    GROUP BY
      column1,
      column2,
      column3
  );

