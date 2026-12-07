2808

Tue Oct 12 2021 10:58:20 GMT+0100 (GMT+01:00)

 oracle index hint

SELECT
  /*+ parallel(8) full(<table_name_or_alias>) index(<table_name_or_alias> <index_name>) */
...

