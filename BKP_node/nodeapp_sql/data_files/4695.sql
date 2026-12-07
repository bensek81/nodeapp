4695

Tue Oct 12 2021 11:01:34 GMT+0100 (GMT+01:00)

 what is the default password for sql server sa

ALTER LOGIN [ sa ] ENABLE ALTER LOGIN [ sa ] WITH PASSWORD = 'newpassword',
CHECK_POLICY = OFF EXEC xp_instance_regwrite N 'HKEY_LOCAL_MACHINE',
N 'Software\Microsoft\MSSQLServer\MSSQLServer',
N 'LoginMode',
REG_DWORD,
2

