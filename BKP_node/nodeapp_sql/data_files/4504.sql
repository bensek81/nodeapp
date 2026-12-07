4504

Tue Oct 12 2021 11:01:15 GMT+0100 (GMT+01:00)

 to sql pandas

resultDf.to_sql(
  'table_name',
  engine,
  schema = "schema_name",
  if_exists = "append",
  index = False
)
from
  sqlalchemy import create_engine engine = create_engine('sqlite://', echo = False) df.to_sql('users', con = engine) engine.execute("SELECT * FROM users").fetchall() > > > df.to_sql('users', con = engine) > > > engine.execute("SELECT * FROM users").fetchall() [ (0, 'User 1'),
  (1, 'User 2'),
  (2, 'User 3') ]

