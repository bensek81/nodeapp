3151

Tue Oct 12 2021 10:58:55 GMT+0100 (GMT+01:00)

 postgres count where true

SELECT
  count(
    CASE
      WHEN myCol THEN 1
    END
  )
FROM
  < table name >

