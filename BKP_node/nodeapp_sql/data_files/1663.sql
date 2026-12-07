1663

Tue Oct 12 2021 10:56:25 GMT+0100 (GMT+01:00)

 install mysql on ubuntu

sudo apt
update
  sudo apt install mysql - server sudo service mysql start sudo mysql_secure_installation sudo mysql - u root In mysql console: DROP USER 'root' @ 'localhost';
CREATE USER 'root' @ '%' IDENTIFIED BY 'YOURPASSWORD';
GRANT ALL PRIVILEGES ON *.* TO 'root' @ '%' WITH GRANT OPTION;
FLUSH PRIVILEGES;
sudo apt
update
  sudo apt install mysql - server sudo mysql_secure_installation # # To install mysql in Ubuntu # # sudo apt install mysql - server # # For configuration sudo mysql_secure_installation # For password type YES
  or y...enter you password # For removing user NO
  or n # For disallow login NO
  or n # For remove database NO
  or n # Reload table YES
  or y # # DONE configurations...# # Start mysql with below command...sudo mysql - u root - p # Enter password which you
add
  in configurations # Now you are all done...sudo apt install mysql - server sudo mysql_secure_installation utility mysql - u root - p sudo apt - get
update
  sudo apt - get install mysql - server

