2027

Tue Oct 12 2021 10:57:01 GMT+0100 (GMT+01:00)

 mysql create a user

CREATE USER 'user' @ 'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON *.* TO 'user' @ 'localhost';
FLUSH PRIVILEGES;
CREATE USER 'norris' @ 'localhost' IDENTIFIED BY 'password';
CREATE USER 'newuser' @ 'localhost' IDENTIFIED BY 'password';
# #
ADD
  user in mysql & & have problem with root user # # # First Login mysql shell..sudo mysql - u root - p # # Also check if you are unable to login in mysql without sudo...# # Creating new user
  and giving permissions...# Goto login shell of mysql...and type below commands...# 1 show databases;
# 2 use mysql;
# 3
select
  user,
  host,
  plugin
from
  mysql.user;
# 4 create user 'your_user_name' @ 'localhost' identified by 'password';
# 5 grant all privileges on *.* to 'your_user_name' @ 'localhost';
# 6
update
  user
set
  plugin = "caching_sha2_password"
where
  User = "your_user_name";
#....Here caching_sha2_password you can see yours in # 3 check # your table
and see column (plugin) don 't use root plugin... #7 flush privileges; #8 EXIT  #### DONE Now you created your user also you can user without sudo...  mysql -u your_user_name -p  ## For password check your step #4 and enter same password...  ## Enjoy ALL DONE.... ## HAVE A NICE DAY!
CREATE USER ' someusername '@' localhost ' IDENTIFIED BY ' password '

