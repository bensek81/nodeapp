134

Tue Oct 12 2021 09:53:46 GMT+0000 (temps universel coordonné)

 Insert from table tsql

SET IDENTITY_INSERT TABLE_TO ON INSERT INTO TABLE_TO(Col1, Col2, Col3, ...ColN) SELECT * FROM TABLE_FROM SET IDENTITY_INSERT TABLE_TO OFF
INSERT INTO TABLE_NAME[(column1, column2, column3, ...columnN)] VALUES(value1, value2, value3, ...valueN);

