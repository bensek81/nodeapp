2746

Tue Oct 12 2021 10:58:14 GMT+0100 (GMT+01:00)

 oracle drop column

ALTER TABLE
  table_name DROP COLUMN column_name;
ALTER TABLE
  my_table DROP COLUMN my_col;
-- To check if column exists before renaming it: DECLARE     l_cnt INTEGER; BEGIN     SELECT count(*) INTO l_cnt     FROM dba_tab_columns		-- or all_tab_columns (depending on grants)     WHERE owner = 'my_schema' AND table_name = 'my_table'      	AND column_name = 'my_col';     IF (l_cnt = 1) THEN         EXECUTE IMMEDIATE 'ALTER TABLE my_schema.my_table DROP COLUMN my_col';     END IF; END;
alter table
  table_name drop column column_name;
alter table
  table_name drop (column_name1, column_name2);

