3231

Tue Oct 12 2021 10:59:04 GMT+0100 (GMT+01:00)

 postgresql combine values in one field

SELECT
  movie,
  string_agg(actor, ', ') AS actor_list
FROM
  tbl
GROUP BY
  1;

