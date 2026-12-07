478

Tue Oct 12 2021 10:54:22 GMT+0100 (GMT+01:00)

 change default maximum runtime mariadb from phpmyadmin

# Display value of max_connections show variables like "max_connections";
Variable_name | Value ---------------------- max_connections | 120 #Change Value set global max_connections = 60000;

