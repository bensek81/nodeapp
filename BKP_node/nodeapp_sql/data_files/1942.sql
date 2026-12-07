1942

Tue Oct 12 2021 10:56:52 GMT+0100 (GMT+01:00)

 mysql backup skip table

mysqldump - u testuser - p testdb --ignore-table testdb.table1 --ignore-table testdb.table2 > /tmp/backup_ignored.sql

