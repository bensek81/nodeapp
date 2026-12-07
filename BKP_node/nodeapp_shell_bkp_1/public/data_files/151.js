151

Mon Oct 11 2021 22:00:12 GMT+0000 (temps universel coordonné)

 FirewallD is not running

systemctl start firewalld
# check the status of the service(running and eanbled) systemctl status firewalld #
if the service is not running, start it systemctl start firewalld #
if the service has exited, restart it(check
    for error
    if any) systemctl restart firewalld #
if the service is not enabled, enable it systemctl enable firewalld
systemctl status firewalld

