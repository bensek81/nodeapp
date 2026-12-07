3114

Tue Oct 12 2021 10:58:51 GMT+0100 (GMT+01:00)

 plsql code for deleting a row from nested table in oracle

DELETE TABLE(
  SELECT
    < nested table name >
  FROM
    < parent table name > < table alias >
  WHERE
    < clause >
) < nested table alias >
WHERE
  < clause >;

