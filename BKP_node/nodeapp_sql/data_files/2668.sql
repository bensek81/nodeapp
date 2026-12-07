2668

Tue Oct 12 2021 10:58:06 GMT+0100 (GMT+01:00)

 oracle change expired password sql developer

-- Changes password for the schema.  -- Add double quotes to new_password in case of special characters ALTER USER my_user IDENTIFIED BY new_password; -- Unlock a user ALTER USER my_user ACCOUNT UNLOCK; -- Unlock and change password ALTER USER my_user IDENTIFIED BY new_password ACCOUNT UNLOCK; -- Force user to change password at first login ALTER USER my_user IDENTIFIED BY PASSWORD EXPIRE;

