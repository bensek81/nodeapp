2614

Tue Oct 12 2021 10:58:00 GMT+0100 (GMT+01:00)

 oracle add column

ALTER TABLE
  table_name
ADD
  column_name data_type constraint;
ALTER TABLE
  tablename MODIFY columnname varchar2(100) -- ALTER TABLE <table> ADD <column> <type>  <constraint>; ALTER TABLE members ADD age NUMBER; ALTER TABLE members ADD birth_date DATE NOT NULL; ALTER TABLE members ADD registering DATE DEFAULT sysdate; ALTER TABLE members ADD member_id NUMBER UNIQUE;
ALTER TABLE
  table_name
ADD
  column_name column_definition;
ALTER TABLE
  table_name
ADD
  column_name data_type constraint;

