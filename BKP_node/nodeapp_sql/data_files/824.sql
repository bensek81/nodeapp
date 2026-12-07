824

Tue Oct 12 2021 10:54:57 GMT+0100 (GMT+01:00)

 delete all table oracle

BEGIN FOR cur_rec IN (
  SELECT
    object_name,
    object_type
  FROM
    user_objects
  WHERE
    object_type IN (
      'TABLE',
      'VIEW',
      'MATERIALIZED VIEW',
      'PACKAGE',
      'PROCEDURE',
      'FUNCTION',
      'SEQUENCE',
      'SYNONYM',
      'PACKAGE BODY'
    )
) LOOP BEGIN IF cur_rec.object_type = 'TABLE' THEN EXECUTE IMMEDIATE 'DROP ' | | cur_rec.object_type | | ' "' | | cur_rec.object_name | | '" CASCADE CONSTRAINTS';
ELSE EXECUTE IMMEDIATE 'DROP ' | | cur_rec.object_type | | ' "' | | cur_rec.object_name | | '"';
END IF;
EXCEPTION
WHEN OTHERS THEN DBMS_OUTPUT.put_line (
  'FAILED: DROP ' | | cur_rec.object_type | | ' "' | | cur_rec.object_name | | '"'
);
END;
END LOOP;
FOR cur_rec IN (
  SELECT
    *
  FROM
    all_synonyms
  WHERE
    table_owner IN (
      SELECT
        USER
      FROM
        dual
    )
) LOOP BEGIN EXECUTE IMMEDIATE 'DROP PUBLIC SYNONYM ' | | cur_rec.synonym_name;
END;
END LOOP;
END;
/
DELETE FROM
  my_table;
-- all rows, commit needed TRUNCATE TABLE my_table;	-- all rows, no possible rollback DELETE FROM my_table WHERE my_id = 12345; DELETE FROM my_table WHERE my_id IN (SELECT id2 FROM my_table2); COMMIT;		-- don't forget it...
DROP TABLE customers PURGE;

