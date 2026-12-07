1080

Tue Oct 12 2021 10:55:24 GMT+0100 (GMT+01:00)

 get clob size oracle

SELECT
  (DBMS_LOB.getlength(your_column_name)) / 1024 / 1024 AS SizeMB
FROM
  your_table

