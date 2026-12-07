1705

Tue Oct 12 2021 10:56:29 GMT+0100 (GMT+01:00)

 job for mysql.service failed because the control process exited with error code. see "systemctl status mysql.service" and "journalctl -xe" for details.

mysqld_safe --defaults-file=/etc/my.cf  chown -R mysql:mysql /var/lib/mysql  /etc/init.d/mysqld start   /etc/init.d/mysqld stop  systemctl restart systemd-logind

