408

Tue Oct 12 2021 10:54:15 GMT+0100 (GMT+01:00)

 backup mysql data only

mysqldump - u testuser - p --no-create-info testdb > /tmp/backup_data_only.sql
mysqldump db_name table_name > table_backup.sql

