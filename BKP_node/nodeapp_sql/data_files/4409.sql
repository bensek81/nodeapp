4409

Tue Oct 12 2021 11:01:05 GMT+0100 (GMT+01:00)

 sqlserver docker

# Run container docker run - e 'ACCEPT_EULA=Y' - e 'SA_PASSWORD=yourStrong(!)Password' - p 1433: 1433 - d mcr.microsoft.com / mssql / server: 2017 - latest # Connect to container docker exec - it [ id ] / opt / mssql - tools / bin / sqlcmd - S localhost - U SA - P "<YourStrong@Passw0rd>" docker run - e "ACCEPT_EULA=Y" - e "SA_PASSWORD=yourStrong(!)Password" - p 1433: 1433 - d mcr.microsoft.com / mssql / server: 2017 - latest

