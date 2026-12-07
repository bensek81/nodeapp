1794

Tue Oct 12 2021 10:56:37 GMT+0100 (GMT+01:00)

 mariadb.service: main process exited, code=exited, status=1/failure

-- if you haven't any real data in your database then clear all in  /var/lib/mysql.  -- After that try again to run command  mysql_install_db --user=mysql --basedir=/usr --datadir=/var/lib/mysql  -- to initialize database directory

