2401

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql set root password

# First Login with administrative account (Even root itself) mysql > use mysql;
mysql >
SET
  PASSWORD FOR 'root' @ 'localhost' = PASSWORD("NewPassword");
mysql > flush privileges;
# Now quit
and login mysql > quit mysql - u root - p # Click enter
and It will prompt you to enter password # Just to be safe you should also still try to log in without entering a password ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'New-Password';
use mysql;
update
  user
set
  authentication_string = PASSWORD("mynewpassword")
where
  User = 'root';
flush privileges;
quit ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'newPassword';
1.If you in skip - grant - tables mode in mysqld_safe: mysql >
UPDATE
  mysql.user
SET
  authentication_string = null
WHERE
  User = 'root';
mysql > FLUSH PRIVILEGES;
mysql > exit;
and then,
in terminal: $ mysql - u root in mysql: mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH caching_sha2_password BY 'yourpasswd';
2.Not in skip - grant - tables mode just in mysql: mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH caching_sha2_password BY 'yourpasswd';
ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'NewPassword';

