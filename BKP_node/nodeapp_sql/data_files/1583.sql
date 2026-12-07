1583

Tue Oct 12 2021 10:56:16 GMT+0100 (GMT+01:00)

 import excel csv into mysql with python

# Insert DataFrame to Table for row in df.itertuples(): cursor.execute(
  '''                 INSERT INTO TestDB.dbo.people_info (Name, Country, Age)                 VALUES (?,?,?)                 ''',
  row.Name,
  row.Country,
  row.Age
) conn.commit() import pandas as pd import pyodbc # Import CSV data = pd.read_csv (r 'C:\Users\Ron\Desktop\Test\People.csv') df = pd.DataFrame(data, columns = [ 'Name', 'Country', 'Age' ]) # Connect to SQL Server conn = pyodbc.connect(
  'Driver={SQL Server};' 'Server=RON\SQLEXPRESS;' 'Database=TestDB;' 'Trusted_Connection=yes;'
) cursor = conn.cursor() # Create Table cursor.execute(
  'CREATE TABLE people_info (Name nvarchar(50), Country nvarchar(50), Age int)'
) # Insert DataFrame to Table for row in df.itertuples(): cursor.execute(
  '''                 INSERT INTO TestDB.dbo.people_info (Name, Country, Age)                 VALUES (?,?,?)                 ''',
  row.Name,
  row.Country,
  row.Age
) conn.commit()

