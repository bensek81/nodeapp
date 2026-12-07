2742

Tue Oct 12 2021 10:58:14 GMT+0100 (GMT+01:00)

 oracle driving site

SELECT
  /*+ DRIVING_SITE(table_name) */
  *
FROM
  table_name @ dblink_name t
WHERE
  t.REGISTER_DATE = trunc(sysdate);

