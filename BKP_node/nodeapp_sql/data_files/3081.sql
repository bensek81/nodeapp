3081

Tue Oct 12 2021 10:58:48 GMT+0100 (GMT+01:00)

 phpmyadmin reset root password

-- DEFAULT: Username:root , Password: &ndash;  (none) mysql> SET PASSWORD FOR root@localhost=PASSWORD('mypassword'); mysql> GRANT ALL PRIVILEGES ON *.* TO root@localhost  	IDENTIFIED BY 'mypassword' WITH GRANT OPTION;

