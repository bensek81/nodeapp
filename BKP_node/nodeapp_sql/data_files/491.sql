491

Tue Oct 12 2021 10:54:24 GMT+0100 (GMT+01:00)

 change root password mysql

# First Login with administrative account (Even root itself) mysql > use mysql;
mysql >
SET
  PASSWORD FOR 'root' @ 'localhost' = PASSWORD("NewPassword");
mysql > flush privileges;
# Now quit
and login mysql > quit mysql - u root - p # Click enter
and It will prompt you to enter password # Just to be safe you should also still try to log in without entering a password $ sudo mysql - u root - p Enter password: (enter your root password) mysql > ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'your_new_password';
mysql > FLUSH PRIVILEGES;
mysql > exit;
then to confirm mysql - u root - p Enter password: * * * * * * * * Success ! ! ! use mysql;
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
# Change
or
update
  mysql root password # Go to win cmd
  and cd into C: \ Program Files \ MySQL \ MySQL Server 8.0 \ bin # Then type in the following: (password - current root password) mysqladmin - u root - p password newpass

