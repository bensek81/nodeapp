1264

Tue Oct 12 2021 10:55:43 GMT+0100 (GMT+01:00)

 how to connect mysql database in jupyter notebook

# In the python cmd,
install packages: pip3 install pymysql pip3 install ipython - sql pip3 install mysqlclient # in the jupyter notebook: import pymysql import pandas as pd conn = pymysql.connect(
  host = 'localhost',
  port = int(3306),
  user = 'root',
  passwd = 'YOUR_PASSWORD',
  db = 'YOUR_DATABASENAME'
) df = pd.read_sql_query("SELECT * FROM 'YOUR_TABLENAME' ", conn) print(df) # % % % load_ext sql # % % % sql mysql + mysqldb: / / < user >: < password > @ localhost / < dataBase > # % % % % sql
SELECT
  *
FROM
  < table >;

