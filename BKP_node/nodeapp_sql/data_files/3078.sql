3078

Tue Oct 12 2021 10:58:48 GMT+0100 (GMT+01:00)

 phpmyadmin default password

// in config.sample.inc.php change this to true $cfg['Servers'][$i]['AllowNoPassword'] = false; // in config.sample.inc.php add this  $cfg['Servers'][$i]['user'] = 'root'; $cfg['Servers'][$i]['password'] = '123'; // refresh
-- DEFAULT: Username:root , Password: &ndash;  (none) mysql> SET PASSWORD FOR root@localhost=PASSWORD('mypassword'); mysql> GRANT ALL PRIVILEGES ON *.* TO root@localhost  	IDENTIFIED BY 'mypassword' WITH GRANT OPTION;

