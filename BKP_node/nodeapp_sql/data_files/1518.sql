1518

Tue Oct 12 2021 10:56:10 GMT+0100 (GMT+01:00)

 how to take database dump in postgresql

pg_dump - U username dbname > dbexport.pgsql pg_dump dbname > outfile # To dump a database called mydb into a SQL - script file: pg_dump mydb > db.sql # To reload such a script into a (freshly created) database named newdb: psql - d newdb - f db.sql psql databasename < data_base_dump

