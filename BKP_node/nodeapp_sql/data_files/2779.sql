2779

Tue Oct 12 2021 10:58:18 GMT+0100 (GMT+01:00)

 oracle force indexes dblink

SELECT
  /*+ DRIVING_SITE(table_name) */
  *
FROM
  table_name @ dblink_name t
WHERE
  t.REGISTER_DATE = trunc(sysdate);

