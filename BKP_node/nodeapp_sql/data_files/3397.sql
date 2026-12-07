3397

Tue Oct 12 2021 10:59:21 GMT+0100 (GMT+01:00)

 python mysql query to dataframe

import mysql.connector import pandas as pd db_connection = mysql.connector.connect(
  host = "localhost",
  user = "user",
  password = "password",
  database = "dbname",
  auth_plugin = 'mysql_native_password'
) df = pd.read_sql("select * from table_name;", con = db_connection) print(df)
from
  sqlalchemy import create_engine import pymysql db_connection_str = 'mysql+pymysql://mysql_user:mysql_password@mysql_host/mysql_db' db_connection = create_engine(db_connection_str) df = pd.read_sql('SELECT * FROM table_name', con = db_connection) # This works with "mysql.connector" as well

