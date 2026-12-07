132

Tue Oct 12 2021 10:12:15 GMT+0000 (temps universel coordonné)

 Fatal error: Maximum execution time of 120 seconds exceeded in

//change this in php.ini  max_execution_time = 500
// you need to add this line at the bottom of your .htaccess file Before # END WordPress Like this...  php_value max_execution_time 1000 # END WordPress

