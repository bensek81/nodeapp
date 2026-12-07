3411

Tue Oct 12 2021 10:59:23 GMT+0100 (GMT+01:00)

 query postgres delete duplicates

DELETE FROM
  dups a USING (
    SELECT
      MIN(ctid) as ctid,
      key
    FROM
      dups
    GROUP BY
      key
    HAVING
      COUNT(*) > 1
  ) b
WHERE
  a.key = b.key
  AND a.ctid <> b.ctid

