1150

Tue Oct 12 2021 10:55:31 GMT+0100 (GMT+01:00)

 grant revoke privileges to mysql username

# in SQL execute # GRANT type_of_permission ON database_name.table_name TO 'username' @ 'localhost';
GRANT ALL PRIVILEGES ON *.* TO 'username' @ 'localhost';
# reload all the privileges FLUSH PRIVILEGES;
# Show Privileges SHOW GRANTS FOR 'username' @ 'localhost';
# Revoke Privileges REVOKE type_of_permission ON database_name.table_name
FROM
  'username' @ 'localhost';

