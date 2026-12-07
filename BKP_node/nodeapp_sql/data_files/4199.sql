4199

Tue Oct 12 2021 11:00:42 GMT+0100 (GMT+01:00)

 sql server docker container

docker run - e "ACCEPT_EULA=Y" - e "SA_PASSWORD=<YourStrong@Passw0rd>" ` - p 1433: 1433 --name sql1 `    -d mcr.microsoft.com/mssql/server:2019-CU3-ubuntu-18.04
# Run container docker run - e 'ACCEPT_EULA=Y' - e 'SA_PASSWORD=yourStrong(!)Password' - p 1433: 1433 - d mcr.microsoft.com / mssql / server: 2017 - latest # Connect to container docker exec - it [ id ] / opt / mssql - tools / bin / sqlcmd - S localhost - U SA - P "<YourStrong@Passw0rd>"

