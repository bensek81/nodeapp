4720

Tue Oct 12 2021 11:01:36 GMT+0100 (GMT+01:00)

 will sqlite update create a new row if row doesnt exist

INSERT INTO
  example(column1, column2)
SELECT
  value_to_insert1,
  value_to_insert2
WHERE
  NOT EXISTS(
    SELECT
      1
    FROM
      example
    WHERE
      column1 = value_to_insert
      AND column2 = value_to_insert
  );

