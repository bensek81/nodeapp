2015

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql copy table1 to table2

INSERT INTO
  TARGET_TABLE (` col1_ `, ` col2_ `)
SELECT
  ` col1 `,
  ` col2 `
FROM
  SOURCE_TABLE
WHERE
  ` foo ` = 1

