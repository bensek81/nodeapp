1411

Tue Oct 12 2021 10:55:57 GMT+0100 (GMT+01:00)

 how to install mysql ubuntu

sudo apt
update
  sudo apt install mysql - server sudo service mysql start sudo mysql_secure_installation sudo mysql - u root In mysql console: DROP USER 'root' @ 'localhost';
CREATE USER 'root' @ '%' IDENTIFIED BY 'YOURPASSWORD';
GRANT ALL PRIVILEGES ON *.* TO 'root' @ '%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
sudo apt
update
  sudo apt install mysql - server sudo mysql_secure_installation sudo apt install mysql - server sudo mysql_secure_installation utility apt - get install mysql - client systemctl status mysql [ mysqld ]

