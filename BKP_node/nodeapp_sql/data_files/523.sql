523

Tue Oct 12 2021 10:54:27 GMT+0100 (GMT+01:00)

 check oracle version

SELECT
  *
FROM
  v $ version;
SELECT
  *
FROM
  v $ version
WHERE
  banner LIKE 'Oracle%';

