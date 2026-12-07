1657

Tue Oct 12 2021 10:56:24 GMT+0100 (GMT+01:00)

 install mssql on ubuntu

sudo apt - get install mssql - server - y sudo wget - qO - https: / / packages.microsoft.com / keys / microsoft.asc | sudo apt - key
add
  - sudo
add
  - apt - repository "$(wget -qO- https://packages.microsoft.com/config/ubuntu/16.04/mssql-server-preview.list)"

