2010

Tue Oct 12 2021 10:57:00 GMT+0100 (GMT+01:00)

 mysql connector/python query example

Press CTRL + C to copy import datetime import mysql.connector cnx = mysql.connector.connect(user = 'scott', database = 'employees') cursor = cnx.cursor() query = (
  "SELECT first_name, last_name, hire_date FROM employees " "WHERE hire_date BETWEEN %s AND %s"
) hire_start = datetime.date(1999, 1, 1) hire_end = datetime.date(1999, 12, 31) cursor.execute(query, (hire_start, hire_end)) for (first_name, last_name, hire_date) in cursor: print(
  "{}, {} was hired on {:%d %b %Y}".format(last_name, first_name, hire_date)
) cursor.close() cnx.close()

