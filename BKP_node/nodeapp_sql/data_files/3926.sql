3926

Tue Oct 12 2021 11:00:15 GMT+0100 (GMT+01:00)

 sql get most recent record

# Use the aggregate MAX(signin) grouped by id.This will list the most recent signin for each id.SELECT id,
MAX(signin) AS most_recent_signin
FROM
  tbl
GROUP BY
  id # To get the whole single record,
  perform an
  INNER JOIN against a subquery which returns only the MAX(signin) per id.SELECT tbl.id,
  signin,
  signout
FROM
  tbl
  INNER JOIN (
    SELECT
      id,
      MAX(signin) AS maxsign
    FROM
      tbl
    GROUP BY
      id
  ) ms ON tbl.id = ms.id
  AND signin = maxsign
WHERE
  tbl.id = 1

