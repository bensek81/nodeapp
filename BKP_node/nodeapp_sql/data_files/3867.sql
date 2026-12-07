3867

Tue Oct 12 2021 11:00:09 GMT+0100 (GMT+01:00)

 sql delete where in select

DELETE FROM
  tableA
WHERE
  ROWID IN (
    SELECT
      q.ROWID
    FROM
      tableA q
      INNER JOIN tableB u on (
        u.qlabel = q.entityrole
        AND u.fieldnum = q.fieldnum
      )
    WHERE
      (
        LENGTH(q.memotext) NOT IN (8, 9, 10)
        OR q.memotext NOT LIKE '%/%/%'
      )
      AND (u.FldFormat = 'Date')
  );

