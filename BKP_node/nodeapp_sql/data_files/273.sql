273

Tue Oct 12 2021 10:54:00 GMT+0100 (GMT+01:00)

 access mysql from remote

mysql > CREATE USER 'monty' @ 'localhost' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ 'localhost' - > WITH GRANT OPTION;
mysql > CREATE USER 'monty' @ '%' IDENTIFIED BY 'some_pass';
mysql > GRANT ALL PRIVILEGES ON *.* TO 'monty' @ '%' - > WITH GRANT OPTION;
# you need to change ufw for allowing 3306 port.sudo ufw allow 3306 # if you are in aws ec2,
you have to change the security group also

