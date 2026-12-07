1783

Tue Oct 12 2021 10:56:36 GMT+0100 (GMT+01:00)

 mac install mysql

Using Homebrew: brew install mysql brew tap homebrew / services brew services start mysql mysqladmin - u root password 'secretpaSSw0rd' Using Docker: docker pull mysql / mysql - server docker run --name=mysql -d mysql/mysql-server
brew install mysql sudo chown - R _mysql: mysql / usr / local / var / mysql sudo mysql.server start sudo mysql / /
set
  password for root user,
  or change root to another user ALTER USER 'root' @ 'localhost' IDENTIFIED WITH mysql_native_password BY 'password';
FLUSH PRIVILEGES;
exit mysql - u root - p

