3494

Tue Oct 12 2021 10:59:31 GMT+0100 (GMT+01:00)

 restore backup mysql .gz

gunzip < yourDatabaseName.sql.gz | mysql - u root - p yourDatabaseName

