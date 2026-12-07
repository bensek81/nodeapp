863

Tue Oct 12 2021 10:55:01 GMT+0100 (GMT+01:00)

 df to sql pandas sql achemy

resultDf.to_sql(
  'table_name',
  engine,
  schema = "schema_name",
  if_exists = "append",
  index = False
)
from
  sqlalchemy import create_engine engine = create_engine('sqlite://', echo = False) df.to_sql('users', con = engine) engine.execute("SELECT * FROM users").fetchall()

