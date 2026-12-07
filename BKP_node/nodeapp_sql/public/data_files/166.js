166

Tue Oct 12 2021 09:53:49 GMT+0000 (temps universel coordonné)

 Mysql Change Database Name

RENAME TABLE old_db.table TO new_db.table;
# Create a dump file
for the database(logged via ssh): mysqldump - u[UserName] - p[Password] - R[DB_Name] > [DB_Name].sql # Create a new blank database by using the mysqladmin command: mysqladmin - u[UserName] - p[Pasword] create[New_DB_Name] # Import the dump file into the new database you created: mysql - u[UserName] - p[Password][New_DB_Name] < [DB_Name].sql # Delete the old MySQL database name(optional): mysqladmin - u[Username] - p[Password] drop[DB_Name]

