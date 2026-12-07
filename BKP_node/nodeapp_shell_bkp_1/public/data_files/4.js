4

Mon Oct 11 2021 21:59:39 GMT+0000 (temps universel coordonné)

 "crontab" change dynamically shell

echo "$(echo '* * * * * php /srv/path/to/file.php' ; crontab -l)" | crontab -

