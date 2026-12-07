4387

Tue Oct 12 2021 11:01:03 GMT+0100 (GMT+01:00)

 sqlite insert if not exists

# id column is assumed to be primary key
INSERT INTO
  destination_table(id, name)
SELECT
  id,
  name
FROM
  source_table s
WHERE
  NOT EXISTS (
    SELECT
      1
    FROM
      destination_table d
    WHERE
      d.id = s.id
  );

