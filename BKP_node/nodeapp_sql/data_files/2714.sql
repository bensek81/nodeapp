2714

Tue Oct 12 2021 10:58:11 GMT+0100 (GMT+01:00)

 oracle create table if not exists

CREATE TABLE IF NOT EXISTS > CREATE TABLE IF NOT EXISTS TEAMS > (
  TEAMNO INTEGER NOT NULL PRIMARY KEY,
  > EmployeeNO INTEGER NOT NULL,
  > DIVISION CHAR(6) NOT NULL
);
DECLARE -- Oracle     existing_table number;			 BEGIN     SELECT count(*) into existing_table FROM ALL_TABLES     WHERE TABLE_NAME = 'table_name' AND OWNER = 'owner';     IF existing_table = 1 then         EXECUTE IMMEDIATE 'DROP TABLE owner.table_name';     END IF; END; / CREATE TABLE owner.table_name (BDAY DATE, [...]);

