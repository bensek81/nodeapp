4561

Tue Oct 12 2021 11:01:21 GMT+0100 (GMT+01:00)

 uninstall mysql ubuntu

$ sudo apt - get remove --purge mysql-server mysql-client mysql-common -y $ sudo apt-get autoremove -y $ sudo apt-get autoclean $ sudo rm -rf /etc/mysql # Delete all MySQL files on your server:  $ sudo find / -iname 'mysql*' -exec rm -rf {} \;
$ sudo apt purge mysql - server * sudo systemctl stop mysql sudo apt - get purge mysql - server mysql - client mysql - common mysql - server - core - * mysql - client - core - * sudo rm - rf / etc / mysql / var / lib / mysql sudo apt - get remove --purge mysql* -y sudo apt-get autoremove -y sudo apt-get autoclean
apt - get --purge remove "mysql*"

