493

Tue Oct 12 2021 10:54:24 GMT+0100 (GMT+01:00)

 change schema of all tables postgres

DO $ $ DECLARE p_table regclass;
BEGIN
SET
  LOCAL search_path = 'xyz';
FOR p_table IN
SELECT
  oid
FROM
  pg_class
WHERE
  relnamespace = 'xyz':: regnamespace
  AND relkind = 'r' LOOP EXECUTE format('ALTER TABLE %s SET SCHEMA public', p_table);
END LOOP;
END;
$ $;

