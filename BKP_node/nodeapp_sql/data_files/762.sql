762

Tue Oct 12 2021 10:54:51 GMT+0100 (GMT+01:00)

 databricks install odbc driver connect to sql server

% sh curl https: / / packages.microsoft.com / keys / microsoft.asc | apt - key
add
  - curl https: / / packages.microsoft.com / config / ubuntu / 16.04 / prod.list > / etc / apt / sources.list.d / mssql - release.list sudo apt - get
update
  sudo ACCEPT_EULA = Y apt - get - q - y install msodbcsql17

