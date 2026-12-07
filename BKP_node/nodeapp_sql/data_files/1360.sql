1360

Tue Oct 12 2021 10:55:52 GMT+0100 (GMT+01:00)

 how to generate a unique random number in mysql

# query
SELECT
  FLOOR(RAND() * 99999) AS random_num
FROM
  YourTableName
WHERE
  "random_num" NOT IN (
    SELECT
      YourColumnName
    FROM
      YourTableName
  )
LIMIT
  1 DO
SELECT
  LEFT(UUID(), 8) INTO @ var;
INSERT INTO
  col (@ var);
WHILE there_is_a_unique_constraint_violation

