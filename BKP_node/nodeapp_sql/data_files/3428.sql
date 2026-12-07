3428

Tue Oct 12 2021 10:59:24 GMT+0100 (GMT+01:00)

 raise errors.NotSupportedError( mysql.connector.errors.NotSupportedError: Authentication plugin 'caching sha2 password' is not supported

You have probably installed mysql - connector instead of mysql - connector - python.So you need to install it again for python3: pip3 install mysql - connector - python # To resolve this error just
add
  auth_plugin import mysql.connector mydb = mysql.connector.connect(
    host = "localhost",
    user = "username",
    password = "password",
    database = "db name",
    auth_plugin = 'mysql_native_password'
  )

