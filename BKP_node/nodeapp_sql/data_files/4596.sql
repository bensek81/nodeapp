4596

Tue Oct 12 2021 11:01:24 GMT+0100 (GMT+01:00)

 update sql user password

-- In case the UPDATE command returns "Column 'Password' is not updatable" run ALTER USER 'root'@'localhost' IDENTIFIED BY 'newPassword'; flush privileges;

