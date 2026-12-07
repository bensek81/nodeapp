2962

Tue Oct 12 2021 10:58:36 GMT+0100 (GMT+01:00)

 oracle sql listagg

SELECT
  job_title,
  LISTAGG(first_name, ',') WITHIN GROUP(
    ORDER BY
      first_name
  ) AS employees
FROM
  employees
GROUP BY
  job_title
ORDER BY
  job_title;

