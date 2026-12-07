1331

Tue Oct 12 2021 10:55:49 GMT+0100 (GMT+01:00)

 how to drop all tables in postgresql

DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
DROP TABLE IF EXISTS tablename;
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;
DO $ $ DECLARE r RECORD;
BEGIN FOR r IN (
  SELECT
    table_name
  FROM
    information_schema.tables
  WHERE
    table_schema = current_schema()
) LOOP EXECUTE 'DROP TABLE IF EXISTS ' | | quote_ident(r.table_name) | | ' CASCADE';
END LOOP;
END $ $;

