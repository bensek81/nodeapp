2370

Tue Oct 12 2021 10:57:36 GMT+0100 (GMT+01:00)

 mysql select if empty result

SELECT
  IFNULL(
    (
      SELECT
        field1
      FROM
        table
      WHERE
        id = 123
      LIMIT
        1
    ), 'not found'
  );

