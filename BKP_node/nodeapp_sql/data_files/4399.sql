4399

Tue Oct 12 2021 11:01:04 GMT+0100 (GMT+01:00)

 sqlite to csv statement

import pandas as pd conn = sqlite3.connect(
  db_file,
  isolation_level = None,
  detect_types = sqlite3.PARSE_COLNAMES
) db_df = pd.read_sql_query("SELECT * FROM table", conn) db_df.to_csv('database.csv', index = False)

