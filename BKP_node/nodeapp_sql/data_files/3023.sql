3023

Tue Oct 12 2021 10:58:42 GMT+0100 (GMT+01:00)

 oracle unlock user

-- Unlock a user ALTER USER my_user ACCOUNT UNLOCK; -- If password is expired  ALTER USER my_user IDENTIFIED BY new_password ACCOUNT UNLOCK;
ALTER USER "MY_SCHEMA_NAME" ACCOUNT UNLOCK;

