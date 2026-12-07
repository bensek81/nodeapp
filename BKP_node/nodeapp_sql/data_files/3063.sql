3063

Tue Oct 12 2021 10:58:46 GMT+0100 (GMT+01:00)

 pandas to sql index

resultDf.to_sql(
  'table_name',
  engine,
  schema = "schema_name",
  if_exists = "append",
  index = False
)

