2545

Tue Oct 12 2021 10:57:53 GMT+0100 (GMT+01:00)

 mysqldump password in file

add
  this to.my.cnf file user can be omitted [ mysqldump ] user = mysqluser password = secret The - p option must be excluded
from
  the command in order to use the password in the config file.Correct: mysqldump & ndash;
u my_username my_db > my_db.sql Wrong: mysqldump & ndash;
u my_username - p my_db > my_db.sql [ mysqldump ] user = mysqluser password = secret

