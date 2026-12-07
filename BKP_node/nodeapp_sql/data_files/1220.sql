1220

Tue Oct 12 2021 10:55:38 GMT+0100 (GMT+01:00)

 how to change a collumn name in sql

-- Oracle, MySQL 8+ ALTER TABLE table_name RENAME COLUMN current_name TO new_name; -- MySQL < 8: ALTER TABLE table_name CHANGE current_name new_name datatype(length); -- SQL Server: EXEC SP_RENAME 'table_name.current_name' , 'new_name', 'COLUMN'
ALTER TABLE
  nom_table RENAME COLUMN colonne_ancien_nom TO colonne_nouveau_nom
ALTER TABLE
  ` table_name ` CHANGE ` old_name ` ` new_name ` VARCHAR(10) CHARACTER
SET
  utf8 COLLATE utf8_general_ci NULL DEFAULT NULL;

