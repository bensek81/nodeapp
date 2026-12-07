1977

Tue Oct 12 2021 10:56:56 GMT+0100 (GMT+01:00)

 mysql change user password

ALTER USER 'user-name' @ 'localhost' IDENTIFIED BY 'NEW_USER_PASSWORD';
FLUSH PRIVILEGES;
SET
  PASSWORD FOR 'user-name' @ 'localhost' = PASSWORD('NEW_USER_PASSWORD');
FLUSH PRIVILEGES;
-- In case the UPDATE command returns "Column 'Password' is not updatable" run ALTER USER 'root'@'localhost' IDENTIFIED BY 'newPassword'; flush privileges;
ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'New-Password';
ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'PASSWORD';
UPDATE
  mysql.user
SET
  authentication_string = PASSWORD("rootpass")
WHERE
  User = 'root';

