2577

Tue Oct 12 2021 10:57:56 GMT+0100 (GMT+01:00)

 not exists mysql

SELECT
  DISTINCT store_type
FROM
  stores
WHERE
  NOT EXISTS (
    SELECT
      *
    FROM
      cities_stores
    WHERE
      cities_stores.store_type = stores.store_type
  );

