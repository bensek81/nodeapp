4361

Tue Oct 12 2021 11:00:59 GMT+0100 (GMT+01:00)

 sqlalchemy default value for column

Column('version', Integer, default = 1) Table(
  "mytable",
  meta,
  Column("somecolumn", Integer, default = 12)
) # a function which counts upwards i = 0 def mydefault(): global i i + = 1 return i t = Table(
  "mytable",
  meta,
  Column('id', Integer, primary_key = True, default = mydefault),
)

