1086

Tue Oct 12 2021 10:55:25 GMT+0100 (GMT+01:00)

 get current date in pyspark sql

% pyspark
from
  pyspark.sql.functions import current_date df1 = df.withColumn("current_date", current_date()) #
Where
  df1 is that dataset you want to
add
  the current date to.

