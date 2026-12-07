80

Tue Oct 12 2021 09:53:41 GMT+0000 (temps universel coordonné)

 ERROR 2002 (HY000): Can't connect to local MySQL server through socket '/var/run/mysqld/mysql.sock' (2) Ask

# # ERROR 2002(HY000): # # Can 't connect to local MySQL server through socket   #### Follow below steps and you good to go... #### sudo dpkg-reconfigure mysql-server-{version_number} ##version_number should be mysql version number installed ## Now try login in mysql shell sudo mysql -u root -p

