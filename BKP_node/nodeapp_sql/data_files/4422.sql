4422

Tue Oct 12 2021 11:01:06 GMT+0100 (GMT+01:00)

 start mysql server mac

brew services stop mysql brew services start mysql brew services restart mysql Using Homebrew: brew install mysql brew tap homebrew / services brew services start mysql mysqladmin - u root password 'secretpaSSw0rd' Using Docker: docker pull mysql / mysql - server docker run --name=mysql -d mysql/mysql-server
sudo mysql.server start brew install mysql sudo chown - R _mysql: mysql / usr / local / var / mysql sudo mysql.server start sudo mysql / /
set
  password for root user,
  or change root to another user ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'password';
FLUSH PRIVILEGES;
exit mysql - u root - p alias mysqlstart = 'sudo /usr/local/mysql/support-files/mysql.server start' alias mysqlstop = 'sudo /usr/local/mysql/support-files/mysql.server stop' alias mysqlstart = 'sudo /usr/local/mysql/support-files/mysql.server start' alias mysqlstop = 'sudo /usr/local/mysql/support-files/mysql.server stop'

