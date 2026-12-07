596

Tue Oct 12 2021 10:54:34 GMT+0100 (GMT+01:00)

 convert sqlite table to pandas dataframe

import sqlite3 import pandas as pd dat = sqlite3.connect('data.db') query = dat.execute("SELECT * From <TABLENAME>") cols = [ column [ 0 ] for column in query.description ] results = pd.DataFrame.from_records(data = query.fetchall(), columns = cols)

