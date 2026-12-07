582

Tue Oct 12 2021 10:54:33 GMT+0100 (GMT+01:00)

 convert .mdf to .bak

BACKUP DATABASE [ NameOfDatabase ] TO DISK = N 'D:\path\filename.bak' WITH NOFORMAT,
NOINIT,
NAME = N 'NameOfDatabase-Full Database Backup',
SKIP,
NOREWIND,
NOUNLOAD,
STATS = 10

