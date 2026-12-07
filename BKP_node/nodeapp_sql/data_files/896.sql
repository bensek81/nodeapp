896

Tue Oct 12 2021 10:55:04 GMT+0100 (GMT+01:00)

 django mysql settings

#
add
  this settings in settings file DATABASES = { 'default': { 'ENGINE': 'django.db.backends.mysql',
  'NAME': 'DB_NAME',
  'USER': 'DB_USER',
  'PASSWORD': 'DB_PASSWORD',
  'HOST': 'localhost',
  #
  Or an IP Address that your DB is hosted on 'PORT': '3306',
  } }

