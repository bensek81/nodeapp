2727

Tue Oct 12 2021 10:58:12 GMT+0100 (GMT+01:00)

 oracle db create new schema

-- 1st Step CREATE USER user_name IDENTIFIED BY password; -- 2nd step GRANT RESOURCE TO user_name; GRANT CONNECT TO user_name; GRANT CREATE VIEW TO user_name; GRANT CREATE SESSION TO user_name; GRANT UNLIMITED TABLESPACE TO user_name;
CREATE USER smith IDENTIFIED BY password;
GRANT CREATE TABLE TO smith;

