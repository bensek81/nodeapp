891

Tue Oct 12 2021 10:55:04 GMT+0100 (GMT+01:00)

 django.core.exceptions.ImproperlyConfigured: mysqlclient 1.4.0 or newer is required; you have 0.10.1.

# here is latest version of pymysql in mysqldb.#
add
  this settings in settings file import pymysql pymysql.version_info = (1, 4, 6, 'final', 0) pymysql.install_as_MySQLdb() import pymysql pymysql.version_info = (1, 3, 13, "final", 0) pymysql.install_as_MySQLdb()

