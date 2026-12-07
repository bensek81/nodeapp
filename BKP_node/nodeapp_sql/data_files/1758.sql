1758

Tue Oct 12 2021 10:56:34 GMT+0100 (GMT+01:00)

 liquibase update row

< changeSet author = "name" id = "123" > <
update
  tableName = "SomeTable" > < column name = "PropertyToSet" value = "1" / > <
where
  > otherProperty = 'otherPropertyValue' < /
where
  > < /
update
  > < / changeSet >

