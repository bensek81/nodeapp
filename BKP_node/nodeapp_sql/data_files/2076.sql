2076

Tue Oct 12 2021 10:57:07 GMT+0100 (GMT+01:00)

 mysql delete duplicate rows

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
DELETE FROM
  FriendsData
WHERE
  fID NOT IN (
    SELECT
      fID
    FROM
      FriendsData
    GROUP BY
      UserID,
      FriendsUserID,
      IsSpecial,
      CreatedBy
  )
DELETE FROM
  table_name
WHERE
  id IN (
    SELECT
      id
    FROM
      (
        SELECT
          id,
          ROW_NUMBER() OVER (
            PARTITION BY field_1
            ORDER BY
              field_1
          ) AS row_num
        FROM
          table_name
      ) t
    WHERE
      row_num > 1
  );

