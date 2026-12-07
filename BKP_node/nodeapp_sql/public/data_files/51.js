51

Tue Oct 12 2021 09:53:38 GMT+0000 (temps universel coordonné)

 CockroachDB create user

#Create User CREATE USER < CREATEDUSER > WITH PASSWORD '<PASSWORD>';
#Grants Permission
for database or table GRANT SELECT, INSERT, UPDATE, DELETE ON DATABASE < DATABASENAME > TO < CREATEDUSER > ;
#Revoke access from database or table REVOKE SELECT ON DATABASE < DATABASENAME > FROM < USER_OR_ROLE > ;

