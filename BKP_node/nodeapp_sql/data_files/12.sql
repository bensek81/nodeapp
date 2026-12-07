12

Tue Oct 12 2021 10:53:34 GMT+0100 (GMT+01:00)

 1396(hy00) mysql error

drop user someuser;
flush privileges;
grant all privileges on *.* to 'someuser' @ 'localhost' with grant option;
create user 'someuser' @ 'localhost' identified by 'somepassword';
ERROR 1396 (HY000): Operation CREATE USER failed for 'someuser' @ 'localhost'

