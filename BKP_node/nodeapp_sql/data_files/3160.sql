3160

Tue Oct 12 2021 10:58:56 GMT+0100 (GMT+01:00)

 postgres delete database

DROP DATABASE IF EXISTS database_name;
CREATE DATABASE testdb1;
DROP DATABASE testdb1;
DROP DATABASE base_de_datos;
/ / SI SALE ESTE MESAJE DE ERROR HAGA LOS PASOS QUE ESTAN A CONTINUACION ERROR: database "base_de_datos" is being accessed by other users SQL state: 55006 Detail: There is 1 other session using the database.----------------------------------------------------------------------  // primer paso --------------------------------- SELECT * FROM pg_stat_activity WHERE datname = 'base_de_datos';  //segundo paso -------------------------------- SELECT 	pg_terminate_backend (pg_stat_activity.pid) FROM 	pg_stat_activity WHERE 	pg_stat_activity.datname = 'base_de_datos';      // tercer paso -------------------------------- DROP DATABASE 'base_de_datos';  // retira las comillas si no funciona DROP DATABASE base_de_datos;
dropdb 'database name' sql - U < user > - c "drop database protodb" DROP DATABASE db_name;

