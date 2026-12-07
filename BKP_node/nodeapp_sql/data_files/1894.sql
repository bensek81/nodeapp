1894

Tue Oct 12 2021 10:56:47 GMT+0100 (GMT+01:00)

 mysql #1093 - You can't specify target table error

DELETE FROM
  story_category
WHERE
  category_id NOT IN (
    SELECT
      cid
    FROM
      (
        SELECT
          DISTINCT category.id AS cid
        FROM
          category
          INNER JOIN story_category ON category_id = category.id
      ) AS c
  )

