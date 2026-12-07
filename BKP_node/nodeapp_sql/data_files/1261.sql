1261

Tue Oct 12 2021 10:55:42 GMT+0100 (GMT+01:00)

 how to combine diff colmun value using group by postgres

SELECT
  movie,
  string_agg(actor, ', ') AS actor_list
FROM
  tbl
GROUP BY
  1;
SELECT
  movie,
  string_agg(
    actor,
    ', '
    ORDER BY
      actor
  ) AS actor_list
FROM
  tbl
GROUP BY
  1;

