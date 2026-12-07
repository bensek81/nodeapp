2399

Tue Oct 12 2021 10:57:39 GMT+0100 (GMT+01:00)

 mysql set password for user

ALTER USER 'user-name' @ 'localhost' IDENTIFIED BY 'NEW_USER_PASSWORD';
FLUSH PRIVILEGES;
SET
  PASSWORD FOR 'user-name' @ 'localhost' = PASSWORD('NEW_USER_PASSWORD');
FLUSH PRIVILEGES;
-- In case the UPDATE command returns "Column 'Password' is not updatable" run ALTER USER 'root'@'localhost' IDENTIFIED BY 'newPassword'; flush privileges;
# `
SET
  PASSWORD FOR < user > = PASSWORD('<plaintext_password>') ` is deprecated
SET
  PASSWORD FOR < user > = '<plaintext_password>';
FLUSH PRIVILEGES;
UPDATE
  mysql.user
SET
  authentication_string = PASSWORD('NEW_USER_PASSWORD')
WHERE
  User = 'user-name'
  AND Host = 'localhost';
FLUSH PRIVILEGES;
CopyCopyCopied !

