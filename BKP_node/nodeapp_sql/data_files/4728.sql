4728

Tue Oct 12 2021 11:01:37 GMT+0100 (GMT+01:00)

 wordpress change user password sql

UPDATE
  ` wp_users `
SET
  ` user_pass ` = MD5('new_password')
WHERE
  ` wp_users `.` user_login ` = "admin_username";

