892

Tue Oct 12 2021 10:55:04 GMT+0100 (GMT+01:00)

 django.db.utils.OperationalError: (1698, "Access denied for user 'root'@'localhost'")

create user 'django' @ 'localhost' identified by 'django-user-password';
grant usage on *.* to 'django' @ 'localhost';
grant all privileges on django - database -1.* to 'django' @ 'localhost';
create user 'django' @ 'localhost' identified by 'django-user-password';
grant usage on *.* to 'django' @ 'localhost';
grant all privileges on django - database -1.* to 'django' @ 'localhost';

