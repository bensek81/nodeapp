1549

Tue Oct 12 2021 10:56:13 GMT+0100 (GMT+01:00)

 how use trigger in sql

CREATE TRIGGER Product_Details_tr BEFORE INSERT ON Product_Details FOR EACH ROW
SET
  NEW.User_ID = CURRENT_USER();
-- Oracle DB Syntax CREATE OR REPLACE TRIGGER {trigger_name}  BEFORE | AFTER  INSERT | UPDATE | DELETE  ON {table_name} (FOR EACH ROW)  {operation to be executed}  -- for example CREATE TRIGGER log_updates  AFTER INSERT OR UPDATE ON Person FOR EACH ROW  INSERT INTO LogPerson(ts, IdPerson, surname) VALUES(CURRENT_TIMESTAMP, NEW.id, NEW.surname);
-- SQL Server Syntax   -- Trigger on an INSERT, UPDATE, or DELETE statement to a table or view (DML Trigger)      CREATE [ OR ALTER ] TRIGGER [ schema_name . ]trigger_name    ON { table | view }    [ WITH <dml_trigger_option> [ ,...n ] ]   { FOR | AFTER | INSTEAD OF }    { [ INSERT ] [ , ] [ UPDATE ] [ , ] [ DELETE ] }    [ WITH APPEND ]   [ NOT FOR REPLICATION ]    AS { sql_statement  [ ; ] [ ,...n ] | EXTERNAL NAME <method specifier [ ; ] > }      <dml_trigger_option> ::=       [ ENCRYPTION ]       [ EXECUTE AS Clause ]      <method_specifier> ::=       assembly_name.class_name.method_name
-- Azure SQL Database Syntax    -- Trigger on an INSERT, UPDATE, or DELETE statement to a table or view (DML Trigger)      CREATE [ OR ALTER ] TRIGGER [ schema_name . ]trigger_name    ON { table | view }     [ WITH <dml_trigger_option> [ ,...n ] ]    { FOR | AFTER | INSTEAD OF }    { [ INSERT ] [ , ] [ UPDATE ] [ , ] [ DELETE ] }      AS { sql_statement  [ ; ] [ ,...n ] [ ; ] > }      <dml_trigger_option> ::=            [ EXECUTE AS Clause ]

