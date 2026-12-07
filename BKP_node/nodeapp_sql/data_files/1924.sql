1924

Tue Oct 12 2021 10:56:50 GMT+0100 (GMT+01:00)

 mysql admin u root p password change password

# First Login with administrative account (Even root itself) mysql > use mysql;
mysql >
SET
  PASSWORD FOR 'root' @ 'localhost' = PASSWORD("NewPassword");
mysql > flush privileges;
# Now quit
and login mysql > quit mysql - u root - p # Click enter
and It will prompt you to enter password # Just to be safe you should also still try to log in without entering a password # Change
or
update
  mysql root password # Go to win cmd
  and cd into C: \ Program Files \ MySQL \ MySQL Server 8.0 \ bin # Then type in the following: (password - current root password) mysqladmin - u root - p password newpass

