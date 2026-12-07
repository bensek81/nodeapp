390

Tue Oct 12 2021 10:54:13 GMT+0100 (GMT+01:00)

 apt install sql server

sudo apt - get
update
  sudo apt - get install - y mssql - server wget - qO - https: / / packages.microsoft.com / keys / microsoft.asc | sudo apt - key
add
  - sudo
add
  - apt - repository "$(wget -qO- https://packages.microsoft.com/config/ubuntu/16.04/mssql-server-2019.list)" sudo
add
  - apt - repository "$(wget -qO- https://packages.microsoft.com/config/ubuntu/18.04/mssql-server-2019.list)" sudo / opt / mssql / bin / mssql - conf setup sudo
add
  - apt - repository "$(wget -qO- https://packages.microsoft.com/config/ubuntu/20.04/mssql-server-2019.list)" systemctl status mssql - server --no-pager

