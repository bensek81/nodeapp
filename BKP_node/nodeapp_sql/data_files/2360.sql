2360

Tue Oct 12 2021 10:57:35 GMT+0100 (GMT+01:00)

 mysql select another database

# databasename.tablename
INSERT INTO
  db1.myday (id, name)
SELECT
  kode,
  nama
FROM
  db2.youday

