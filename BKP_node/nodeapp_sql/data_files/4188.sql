4188

Tue Oct 12 2021 11:00:41 GMT+0100 (GMT+01:00)

 sql server create table column default value constraint name

ALTER TABLE
  < table_name >
ADD
  DEFAULT < DEFAULT_VALUE > FOR < NAME_OF_COLUMN > Name Varchar(255) default "Fred" CREATE TABLE dbo.doc_exz (
    column_a INT,
    column_b INT CONSTRAINT DF_Doc_Exz_Column_B DEFAULT 50
  );

