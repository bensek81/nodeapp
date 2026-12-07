481

Tue Oct 12 2021 10:54:23 GMT+0100 (GMT+01:00)

 change mysql password from command line

ALTER USER 'root' @ 'localhost' IDENTIFIED BY 'New-Password';
# `
SET
  PASSWORD FOR < user > = PASSWORD('<plaintext_password>') ` is deprecated
SET
  PASSWORD FOR < user > = '<plaintext_password>';
FLUSH PRIVILEGES;

