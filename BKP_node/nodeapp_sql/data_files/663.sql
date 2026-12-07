663

Tue Oct 12 2021 10:54:41 GMT+0100 (GMT+01:00)

 create engine sqlalchemy with parsed url sql server

import urllib params = urllib.parse.quote_plus(
  "DRIVER={SQL Server Native Client 10.0};SERVER=dagger;DATABASE=test;UID=user;PWD=password"
) engine = create_engine("mssql+pyodbc:///?odbc_connect=%s" % params)

