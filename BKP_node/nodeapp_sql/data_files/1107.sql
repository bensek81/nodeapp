1107

Tue Oct 12 2021 10:55:27 GMT+0100 (GMT+01:00)

 get last inserted primary key

INSERT INTO
  dbo.Table(columns) OUTPUT INSERTED.p_key,
  INSERTED.someothercolumnhere.......VALUES(...)

