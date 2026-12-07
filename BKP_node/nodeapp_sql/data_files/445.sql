445

Tue Oct 12 2021 10:54:19 GMT+0100 (GMT+01:00)

 can't connect to local mysql server through socket '/tmp/mysql.sock' (2)

Try to start the MySQL server: mysql.server start # Remove mysql sudo apt - get remove --purge mysql\*  #update repositories sudo apt update  # Reinstall it sudo apt install mysql-server mysql-client  # Test if it runs sudo mysql  # You can install also thes pachages. Optionnaly sudo apt install php  #mesabo youbeyou
ln - s / private / var / mysql / mysql.sock / tmp / mysql.sock sudo / usr / local / mysql / support - files / mysql.server start

