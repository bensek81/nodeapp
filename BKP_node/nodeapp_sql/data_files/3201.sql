3201

Tue Oct 12 2021 10:59:01 GMT+0100 (GMT+01:00)

 postgres set sequence value to max id

SELECT
  setval(
    'table_id_seq',
    (
      SELECT
        MAX(id)
      FROM
        table
    )
  );

