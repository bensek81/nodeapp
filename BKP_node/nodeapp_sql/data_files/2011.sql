2011

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql connector in flask

from
  flask import Flask,
  render_template,
  request
from
  flask_mysqldb import MySQL app = Flask(__name__) app.config [ 'MYSQL_HOST' ] = 'localhost' app.config [ 'MYSQL_USER' ] = 'root' app.config [ 'MYSQL_PASSWORD' ] = 'root' app.config [ 'MYSQL_DB' ] = 'MyDB' mysql = MySQL(app) @ app.route('/', methods = [ 'GET', 'POST' ]) def index(): if request.method = = "POST": details = request.form firstName = details [ 'fname' ] lastName = details [ 'lname' ] cur = mysql.connection.cursor() cur.execute(
    "INSERT INTO MyUsers(firstName, lastName) VALUES (%s, %s)",
    (firstName, lastName)
  ) mysql.connection.commit() cur.close() return 'success' return render_template('index.html') if __name__ = = '__main__': app.run()
from
  flask import Flask,
  render_template,
  request
from
  flask_mysqldb import MySQL app = Flask(__name__) app.config [ 'MYSQL_HOST' ] = 'localhost' app.config [ 'MYSQL_USER' ] = 'root' app.config [ 'MYSQL_PASSWORD' ] = 'root' app.config [ 'MYSQL_DB' ] = 'MyDB' mysql = MySQL(app) @ app.route('/', methods = [ 'GET', 'POST' ]) def index(): if request.method = = "POST": details = request.form firstName = details [ 'fname' ] lastName = details [ 'lname' ] cur = mysql.connection.cursor() cur.execute(
    "INSERT INTO MyUsers(firstName, lastName) VALUES (%s, %s)",
    (firstName, lastName)
  ) mysql.connection.commit() cur.close() return 'success' return render_template('index.html') if __name__ = = '__main__': app.run()

