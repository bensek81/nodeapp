3308

Tue Oct 12 2021 10:59:13 GMT+0100 (GMT+01:00)

 postgresql remove duplicate rows 2 columns

DELETE FROM
  sf_table
WHERE
  id IN (
    SELECT
      id
    FROM
      (
        SELECT
          id,
          ROW_NUMBER() OVER(
            PARTITION BY tosp,
            icd
            ORDER BY
              id
          ) AS row_num
        FROM
          sf_table
      ) t
    WHERE
      t.row_num > 1
  );

