2329

Tue Oct 12 2021 10:57:32 GMT+0100 (GMT+01:00)

 mysql remove duplicates

DELETE t1
FROM
  subscriptions t1
  INNER JOIN subscriptions t2
WHERE
  t1.id < t2.id
  AND t1.user_id = t2.user_id
  AND t1.name = t2.name
DELETE FROM
  table_name
WHERE
  id NOT IN (
    SELECT
      id
    FROM
      table_name
    GROUP BY
      field_1,
      field_2
  ) DELETE c1
FROM
  contacts c1
  INNER JOIN contacts c2
WHERE
  c1.id > c2.id
  AND c1.email = c2.email;
DELETE FROM
  CONTACTS
WHERE
  ID NOT IN (
    SELECT
      *
    FROM
      (
        SELECT
          max(ID)
        FROM
          CONTACTS
        GROUP BY
          EMAIL
      ) t
  );
-- &dArr; Test it &dArr; (Fiddle source link)
SELECT
  col1,
  COUNT(col1),
  col2,
  COUNT(col2)
FROM
  table_name
GROUP BY
  col1,
  col2
HAVING
  (COUNT(col1) > 1)
  AND (COUNT(col2) > 1);
DELETE t1
FROM
  contacts t1
  INNER JOIN contacts t2
WHERE
  t1.id < t2.id
  AND t1.email = t2.email;
Code language: SQL (Structured Query Language) (sql)

