311

Tue Oct 12 2021 10:54:05 GMT+0100 (GMT+01:00)

 add unique constraint sql server multiple columns

ALTER TABLE
  dbo.User
ADD
  CONSTRAINT ucCodes UNIQUE (fcode, scode, dcode)

