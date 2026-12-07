3257

Tue Oct 12 2021 10:59:07 GMT+0100 (GMT+01:00)

 postgresql dump and restore db

psql - U postgres - h localhost - p 5432 - f data_dump.sql psql - d database_name - f backup.sql # To dump a database called mydb into a SQL - script file: pg_dump mydb > db.sql # To reload such a script into a (freshly created) database named newdb: psql - d newdb - f db.sql

