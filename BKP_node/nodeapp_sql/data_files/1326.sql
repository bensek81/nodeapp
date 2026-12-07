1326

Tue Oct 12 2021 10:55:48 GMT+0100 (GMT+01:00)

 how to download SQL in ubuntu

wget - qO - https: / / packages.microsoft.com / keys / microsoft.asc | sudo apt - key
add
  - sudo
add
  - apt - repository "$(wget -qO- https://packages.microsoft.com/config/ubuntu/20.04/mssql-server-2019.list)" sudo apt - get
update
  sudo apt - get install - y mssql - server sudo / opt / mssql / bin / mssql - conf setup systemctl status mssql - server --no-pager
SELECT
  User,
  Host,
  authentication_string
FROM
  mysql.user;

