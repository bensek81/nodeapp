560

Tue Oct 12 2021 10:54:31 GMT+0100 (GMT+01:00)

 configure mysql database django

You need to make changes in project settings.py.Provide USER
and PASSWORD for your database If your database isn 't mysql change ENGINE  DATABASES = {     ' default ': {         ' ENGINE ': ' django.db.backends.mysql ',         ' NAME ': ' myproject ',         ' USER ': ' root ',         ' PASSWORD ': ' rootpassword ',         ' HOST ': ' localhost ',         ' PORT ': '',     } }
$ brew reinstall openssl 	#run two commands under "For compilers to find openssl@1.1 you may need to set:" $ pip install mysqlclient
sudo apt install python3-dev libmysqlclient-dev default-libmysqlclient-dev

