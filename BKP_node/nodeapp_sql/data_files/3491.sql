3491

Tue Oct 12 2021 10:59:31 GMT+0100 (GMT+01:00)

 restart postgresql.service Failed to restart postgresql.service: Unit not found.

systemctl list - units | grep postgresql service postgresql -12.service restart

