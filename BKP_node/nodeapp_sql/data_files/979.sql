979

Tue Oct 12 2021 10:55:14 GMT+0100 (GMT+01:00)

 excel export from sql using python

import pandas as pd import xlsxwriter import pyodbc conn = pyodbc.connect(
  'Driver={SQL Server}; Server=ServerIP; uid=UID; pwd=Password; Trusted_Connection=No;'
) with pd.ExcelWriter(
  "Output.xlsx",
  engine = "xlsxwriter",
  options = { 'strings_to_numbers': True,
  'strings_to_formulas': False }
) as writer: try: df = pd.read_sql("Select * from Orders", conn) df.to_excel(
  writer,
  sheet_name = "Sheet1",
  header = True,
  index = False
) print("File saved successfully!")
except
: print("There is an error")

