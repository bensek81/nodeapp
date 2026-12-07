169

Tue Oct 12 2021 10:39:09 GMT+0000 (temps universel coordonné)

 UnexpectedValueException The stream or file "/var/www/html/storage/logs/laravel.log" could not be opened in append mode: failed to open stream: Permission denied

$ chmod - R 775 storage bootstrap / cache
chmod 777 - R storage bootstrap / cache
# setenforce 0

