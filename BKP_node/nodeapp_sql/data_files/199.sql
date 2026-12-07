199

Tue Oct 12 2021 10:53:53 GMT+0100 (GMT+01:00)

 SQL: merging multiple row data in string

DECLARE @ Names VARCHAR(8000)
SELECT
  @ Names = COALESCE(@ Names + ', ', '') + ISNULL(Name, 'N/A')
FROM
  People

