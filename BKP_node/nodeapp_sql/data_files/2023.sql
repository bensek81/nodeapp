2023

Tue Oct 12 2021 10:57:01 GMT+0100 (GMT+01:00)

 mysql count rows returned

SELECT
  COUNT(*)
FROM
  my_table;
SELECT
  COUNT(*)
FROM
  my_table
WHERE
  my_column IS NULL;
SELECT
  COUNT(*)
FROM
  my_table
WHERE
  my_column = 'my_value';
SELECT
  COUNT(DISTINCT tel) gender_count,
  COUNT(
    DISTINCT CASE
      WHEN gender = 'male' THEN tel
    END
  ) male_count,
  COUNT(
    DISTINCT CASE
      WHEN gender = 'female' THEN tel
    END
  ) female_count
FROM
  people;
SELECT
  *
FROM
  ` your_table `
LIMIT
  0, 5000
select
  count(*)
from
  (
    select
      *
    from
      foo
  ) as x;

