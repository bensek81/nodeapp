2195

Tue Oct 12 2021 10:57:19 GMT+0100 (GMT+01:00)

 mysql how to change default charset

ALTER DATABASE databasename CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;
ALTER TABLE
  tablename CONVERT TO CHARACTER
SET
  utf8mb4 COLLATE utf8mb4_unicode_ci;
mysql > SHOW VARIABLES LIKE 'char%';
SHOW VARIABLES LIKE 'collation%';
+ --------------------------+----------------------------+ | Variable_name            | Value                      | +--------------------------+----------------------------+ | character_set_client     | utf8mb4                    | | character_set_connection | utf8mb4                    | | character_set_database   | utf8mb4                    | | character_set_filesystem | binary                     | | character_set_results    | utf8mb4                    | | character_set_server     | utf8mb4                    | | character_set_system     | utf8                       | | character_sets_dir       | /usr/share/mysql/charsets/ | +--------------------------+----------------------------+ 8 rows in set (0.00 sec)  +----------------------+--------------------+ | Variable_name        | Value              | +----------------------+--------------------+ | collation_connection | utf8mb4_general_ci | | collation_database   | utf8mb4_unicode_ci | | collation_server     | utf8mb4_unicode_ci | +----------------------+--------------------+ 3 rows in set (0.00 sec)

