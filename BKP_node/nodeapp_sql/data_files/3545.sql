3545

Tue Oct 12 2021 10:59:36 GMT+0100 (GMT+01:00)

 search query in mysql

SELECT
  *
FROM
  ` articles `
where
  (description LIKE '%how to make%')
SELECT
  *
FROM
  table_name
WHERE
  MATCH(col1, col2) AGAINST('search terms' IN NATURAL LANGUAGE MODE) mysql > CREATE TABLE tutorial (
    id INT UNSIGNED AUTO_INCREMENT NOT NULL PRIMARY KEY,
    title VARCHAR(200),
    description TEXT,
    FULLTEXT(title, description)
  ) ENGINE = InnoDB;
Query OK,
0 rows affected (2.40 sec)

