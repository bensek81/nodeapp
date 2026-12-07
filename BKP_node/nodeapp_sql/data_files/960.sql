960

Tue Oct 12 2021 10:55:12 GMT+0100 (GMT+01:00)

 ef core entity framework sqlite cli

dotnet tool install --global dotnet-ef dotnet add package Microsoft.EntityFrameworkCore.Design --version 3.1.* dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 3.1.* dotnet ef migrations add InitialCreate dotnet ef database update

