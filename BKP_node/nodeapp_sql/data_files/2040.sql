2040

Tue Oct 12 2021 10:57:03 GMT+0100 (GMT+01:00)

 mysql create user

CREATE USER 'user' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'user' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'norris' @ 'localhost' IDENTIFIED BY 'password';
# First Login mysql shell..sudo mysql - u root - p CREATE USER 'username' @ 'localhost' IDENTIFIED BY 'P4ssW0rd';
GRANT ALL PRIVILEGES ON *.* TO 'username' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
# grant permissions to a specic database
and /
or table GRANT ALL PRIVILEGES ON database.table TO 'newuser' @ 'localhost';
#
Or grant wildcar permission to any DB / table GRANT ALL PRIVILEGES ON *.* TO 'newuser' @ 'localhost';
Create MYsql USER
AND grant access to the database

