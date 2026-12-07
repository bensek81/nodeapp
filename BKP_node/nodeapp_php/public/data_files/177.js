177

Tue Oct 12 2021 10:12:19 GMT+0000 (temps universel coordonné)

 Install or enable PHP's gd extension

#install gd extension, 7.4 replace it with your version sudo apt - get install php7 .4 - gd #check
if installed php - m | grep gd #restart your web server sudo service apache2 restart or sudo service nginx restart
apt - get install php - gd
yum install gd gd - devel php - gd and then restart apache: service httpd restart[gd] extension = /path/to / gd.so # use the gd.so absolute path here

